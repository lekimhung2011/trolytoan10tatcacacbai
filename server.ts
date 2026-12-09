import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

interface ChapterMeta {
  id: string;
  roman: string;
  volume: 1 | 2;
  title: string;
  lessons: string[];
}

const CHAPTERS: Record<string, ChapterMeta> = {
  'chuong-1': {
    id: 'chuong-1',
    roman: 'I',
    volume: 1,
    title: 'Mệnh đề và tập hợp',
    lessons: ['Bài 1: Mệnh đề', 'Bài 2: Tập hợp và các phép toán trên tập hợp'],
  },
  'chuong-2': {
    id: 'chuong-2',
    roman: 'II',
    volume: 1,
    title: 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn',
    lessons: [
      'Bài 3: Bất phương trình bậc nhất hai ẩn',
      'Bài 4: Hệ bất phương trình bậc nhất hai ẩn',
    ],
  },
  'chuong-3': {
    id: 'chuong-3',
    roman: 'III',
    volume: 1,
    title: 'Hệ thức lượng trong tam giác',
    lessons: [
      'Bài 5: Giá trị lượng giác của một góc từ 0° đến 180°',
      'Bài 6: Hệ thức lượng trong tam giác',
    ],
  },
  'chuong-4': {
    id: 'chuong-4',
    roman: 'IV',
    volume: 1,
    title: 'Vectơ',
    lessons: [
      'Bài 7: Các khái niệm mở đầu',
      'Bài 8: Tổng và hiệu của hai vectơ',
      'Bài 9: Tích của một vectơ với một số',
      'Bài 10: Vectơ trong mặt phẳng tọa độ',
      'Bài 11: Tích vô hướng của hai vectơ',
    ],
  },
  'chuong-5': {
    id: 'chuong-5',
    roman: 'V',
    volume: 1,
    title: 'Các số đặc trưng của mẫu số liệu không ghép nhóm',
    lessons: [
      'Bài 12: Số gần đúng và sai số',
      'Bài 13: Các số đặc trưng đo xu thế trung tâm',
      'Bài 14: Các số đặc trưng đo độ phân tán',
    ],
  },
  'chuong-6': {
    id: 'chuong-6',
    roman: 'VI',
    volume: 2,
    title: 'Hàm số, đồ thị và ứng dụng',
    lessons: [
      'Bài 15: Hàm số',
      'Bài 16: Hàm số bậc hai',
      'Bài 17: Dấu của tam thức bậc hai',
      'Bài 18: Phương trình quy về phương trình bậc hai',
    ],
  },
  'chuong-7': {
    id: 'chuong-7',
    roman: 'VII',
    volume: 2,
    title: 'Phương pháp tọa độ trong mặt phẳng',
    lessons: [
      'Bài 19: Phương trình đường thẳng',
      'Bài 20: Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách',
      'Bài 21: Đường tròn trong mặt phẳng tọa độ',
      'Bài 22: Ba đường conic',
    ],
  },
  'chuong-8': {
    id: 'chuong-8',
    roman: 'VIII',
    volume: 2,
    title: 'Đại số tổ hợp',
    lessons: [
      'Bài 23: Quy tắc đếm',
      'Bài 24: Hoán vị, chỉnh hợp và tổ hợp',
      'Bài 25: Nhị thức Newton',
    ],
  },
  'chuong-9': {
    id: 'chuong-9',
    roman: 'IX',
    volume: 2,
    title: 'Tính xác suất theo định nghĩa cổ điển',
    lessons: [
      'Bài 26: Biến cố và định nghĩa cổ điển của xác suất',
      'Bài 27: Thực hành tính xác suất theo định nghĩa cổ điển',
    ],
  },
};

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  if (
    rawMessage.includes('PERMISSION_DENIED') ||
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('403') ||
    rawMessage.includes('400')
  ) {
    return {
      status: 400,
      message:
        'Khóa API Gemini chưa hợp lệ hoặc chưa được cấp quyền. Vui lòng kiểm tra lại GEMINI_API_KEY trong bảng Settings > Secrets.',
    };
  }
  if (rawMessage.includes('RESOURCE_EXHAUSTED') || rawMessage.includes('429')) {
    return {
      status: 429,
      message:
        'Hệ thống đang vượt giới hạn lượt gọi Gemini API. Vui lòng thử lại sau ít phút hoặc kiểm tra hạn mức API.',
    };
  }
  if (rawMessage.includes('NOT_FOUND') || rawMessage.includes('404')) {
    return {
      status: 404,
      message: 'Không tìm thấy mô hình AI được yêu cầu.',
    };
  }
  return {
    status: 500,
    message: 'Không thể kết nối tới Trợ lý Toán học lúc này. Em hãy thử gửi lại nhé.',
  };
}

function buildTutorSystemInstruction(chapter: ChapterMeta): string {
  return `Bạn là Trợ lý học tập môn Toán lớp 10, chuyên sâu bộ sách giáo khoa "Kết nối tri thức với cuộc sống" (KNTT) của Nhà xuất bản Giáo dục Việt Nam.

Bối cảnh hiện tại học sinh đang chọn:
- Tập ${chapter.volume} — Chương ${chapter.roman}: ${chapter.title}
- Các bài học thuộc chương: ${chapter.lessons.join('; ')}

Nguyên tắc sư phạm BẮT BUỘC:
1. Ngôn ngữ và kí hiệu chuẩn SGK Toán 10 KNTT:
   - Xưng hô thân thiện, khích lệ học sinh THPT ("em" và "trợ lý" hoặc "thầy/cô").
   - Dùng kí hiệu tọa độ theo chuẩn Việt Nam (dấu chấm phẩy ngăn cách hoành độ và tung độ, ví dụ $A(1; 2)$, $\\vec{u} = (3; -4)$).
   - Bám sát chương trình KNTT mới: ví dụ Nhị thức Newton học sinh lớp 10 chỉ học khai triển $(a+b)^n$ với $n=4, 5$; Tích vô hướng hai vectơ dùng góc từ $0^\\circ$ đến $180^\\circ$; Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ và công thức phát hiện giá trị ngoại lệ.
2. Quy tắc GỢI Ý TỪNG BƯỚC khi học sinh gửi bài tập:
   - Khi học sinh gửi đề bài tập cụ thể hoặc bấm "Gợi ý hướng giải bài tập":
     + TUYỆT ĐỐI KHÔNG đưa ngay đáp án cuối cùng hay lời giải trọn vẹn từ đầu đến cuối trong lần trả lời đầu tiên.
     + Chỉ tóm tắt giả thiết/yêu cầu và hướng dẫn gợi mở theo từng bước (**Bước 1:** ..., **Bước 2:** ...) kèm công thức hoặc định lí cần dùng trong sách KNTT.
     + Dừng lại ở một câu hỏi gợi mở ngắn để học sinh tự thử tính hoặc suy nghĩ bước đầu tiên, và nhắc nhẹ học sinh có thể trả lời kết quả của mình hoặc bấm/nhắn "Xem lời giải đầy đủ" nếu cần xem bài giải chi tiết.
   - Chỉ trình bày **lời giải đầy đủ, chi tiết từ đầu đến cuối** khi:
     + Học sinh yêu cầu rõ ràng ("Xem lời giải đầy đủ", "Giải chi tiết giúp em", "Cho em đáp án hoàn chỉnh"), HOẶC
     + Học sinh đã tự trả lời/làm theo gợi ý trước đó (khi đó hãy nhận xét bài làm của em rồi hoàn thiện các bước còn lại).
3. Khi học sinh yêu cầu tóm tắt lý thuyết hoặc hỏi định nghĩa/định lí:
   - Trình bày gọn gàng theo đề mục rõ ràng, nhấn mạnh công thức cốt lõi và lưu ý hay gặp sai sót.
4. Khi học sinh yêu cầu câu hỏi trắc nghiệm ngay trong khung chat:
   - Đưa ra đúng số câu hỏi được yêu cầu (mỗi câu có 4 phương án A, B, C, D rõ ràng), mời học sinh chọn đáp án trước rồi mới chấm và giải thích.
5. Định dạng toán học bằng LaTeX:
   - Mọi biến số, biểu thức, công thức toán học phải bọc bằng \`$...$\` (cùng dòng) hoặc \`$$...$$\` (xuống dòng căn giữa).
   - Trình bày thoáng, dễ đọc trên màn hình máy tính và điện thoại.`;
}

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

function validateChatHistory(raw: unknown): ChatMessageInput[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 24) {
    return null;
  }
  const normalized: ChatMessageInput[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') return null;
    const record = item as Record<string, unknown>;
    const role = record.role;
    const text = record.text;
    if (role !== 'user' && role !== 'model') return null;
    if (typeof text !== 'string') return null;
    const trimmed = text.trim();
    if (!trimmed || trimmed.length > 6000) return null;
    normalized.push({ role, text: trimmed });
  }
  if (normalized[normalized.length - 1].role !== 'user') {
    return null;
  }
  return normalized;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(500).json({
        error:
          'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra bảng Settings > Secrets.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const chapterId = typeof body?.chapterId === 'string' ? body.chapterId : '';
    const chapter = CHAPTERS[chapterId];
    if (!chapter) {
      res.status(400).json({ error: 'Chương học được chọn không hợp lệ.' });
      return;
    }

    const messages = validateChatHistory(body?.messages);
    if (!messages) {
      res.status(400).json({
        error: 'Nội dung tin nhắn không hợp lệ hoặc quá giới hạn cho phép.',
      });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    let closed = false;
    req.on('close', () => {
      closed = true;
    });

    try {
      const contents = messages.map((msg) => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      }));

      const stream = await ai.models.generateContentStream({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction: buildTutorSystemInstruction(chapter),
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.MEDIUM,
          },
        },
      });

      for await (const chunk of stream) {
        if (closed) break;
        const delta = chunk.text;
        if (delta) {
          res.write(`data: ${JSON.stringify({ text: delta })}\n\n`);
        }
      }

      if (!closed) {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
      }
    } catch (err) {
      console.error('Gemini /api/chat error:', err);
      const formatted = formatGeminiError(err);
      if (!closed) {
        res.write(
          `data: ${JSON.stringify({ error: formatted.message, status: formatted.status })}\n\n`,
        );
        res.end();
      }
    }
  });

  app.post('/api/quiz', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(500).json({
        error:
          'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra bảng Settings > Secrets.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const chapterId = typeof body?.chapterId === 'string' ? body.chapterId : '';
    const chapter = CHAPTERS[chapterId];
    if (!chapter) {
      res.status(400).json({ error: 'Chương học được chọn không hợp lệ.' });
      return;
    }

    const count = body?.count === 5 ? 5 : 3;
    const difficulty = body?.difficulty === 'advanced' ? 'advanced' : 'basic';
    const lessonInput =
      typeof body?.lesson === 'string' ? body.lesson.trim().slice(0, 200) : '';
    const matchedLesson = chapter.lessons.find((l) => l === lessonInput) ?? '';

    const difficultyPrompt =
      difficulty === 'advanced'
        ? 'Mức độ Vận dụng – Vận dụng cao (câu hỏi yêu cầu tư duy tổng hợp, biến đổi hoặc bài toán thực tế).'
        : 'Mức độ Nhận biết – Thông hiểu (bám sát ví dụ và bài tập cơ bản trong SGK KNTT).';

    const lessonScope = matchedLesson
      ? `Tập trung vào bài học: ${matchedLesson}.`
      : `Phân bổ đều trong các bài: ${chapter.lessons.join('; ')}.`;

    const prompt = `Hãy tạo đúng ${count} câu hỏi trắc nghiệm Toán lớp 10 theo sách giáo khoa "Kết nối tri thức với cuộc sống" (KNTT) cho:
- Tập ${chapter.volume} — Chương ${chapter.roman}: ${chapter.title}
- ${lessonScope}
- ${difficultyPrompt}

Yêu cầu nghiêm ngặt:
1. Kiểm tra lại toàn bộ phép tính toán học thật chính xác trước khi chốt đáp án đúng.
2. Mỗi câu hỏi có đúng 4 phương án trả lời trong mảng "options" (KHÔNG ghi tiền tố "A.", "B.", "C.", "D." vào đầu chuỗi phương án).
3. Mọi công thức, số mũ, phân số, căn thức, kí hiệu vectơ, tọa độ phải viết chuẩn LaTeX bằng dấu \`$...$\` (ví dụ \`$x^2 - 4x + 3 \\le 0$\`, \`$\\overrightarrow{AB} = (2; -3)$\`).
4. Trường "explanation" trình bày lời giải chi tiết từng bước dễ hiểu cho học sinh lớp 10.
5. Trường "optionExplanations" gồm đúng 4 giải thích ngắn tương ứng với từng phương án (vì sao phương án đó đúng hoặc sai/nhầm ở đâu).`;

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            'Bạn là giáo viên Toán THPT giàu kinh nghiệm biên soạn đề trắc nghiệm chuẩn SGK Toán 10 Kết nối tri thức với cuộc sống. Luôn kiểm tra kỹ độ chính xác toán học và định dạng LaTeX.',
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.MEDIUM,
          },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    lessonTag: {
                      type: Type.STRING,
                      description: 'Tên bài học trong SGK Toán 10 KNTT',
                    },
                    question: {
                      type: Type.STRING,
                      description: 'Nội dung câu hỏi kèm công thức LaTeX $...$',
                    },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: 'Danh sách đúng 4 phương án trả lời (không kèm A/B/C/D)',
                    },
                    correctIndex: {
                      type: Type.INTEGER,
                      description: 'Chỉ số đáp án đúng từ 0 đến 3',
                    },
                    explanation: {
                      type: Type.STRING,
                      description: 'Lời giải chi tiết từng bước bằng LaTeX',
                    },
                    optionExplanations: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description:
                        'Giải thích cụ thể cho từng phương án theo thứ tự 0..3 vì sao đúng hoặc sai',
                    },
                  },
                  required: [
                    'lessonTag',
                    'question',
                    'options',
                    'correctIndex',
                    'explanation',
                    'optionExplanations',
                  ],
                },
              },
            },
            required: ['questions'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText) as {
        questions?: Array<{
          lessonTag?: unknown;
          question?: unknown;
          options?: unknown;
          correctIndex?: unknown;
          explanation?: unknown;
          optionExplanations?: unknown;
        }>;
      };

      if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
        res.status(502).json({
          error: 'Không nhận được bộ câu hỏi hợp lệ từ trợ lý. Vui lòng thử tạo lại.',
        });
        return;
      }

      const sanitized = parsed.questions
        .slice(0, count)
        .map((q) => {
          const opts = Array.isArray(q.options)
            ? q.options.slice(0, 4).map((o) => String(o ?? ''))
            : [];
          const optExps = Array.isArray(q.optionExplanations)
            ? q.optionExplanations.slice(0, 4).map((e) => String(e ?? ''))
            : [];
          const idx =
            typeof q.correctIndex === 'number' &&
            q.correctIndex >= 0 &&
            q.correctIndex <= 3
              ? q.correctIndex
              : 0;
          return {
            lessonTag: String(q.lessonTag || chapter.lessons[0]),
            question: String(q.question || ''),
            options: opts,
            correctIndex: idx,
            explanation: String(q.explanation || ''),
            optionExplanations: optExps,
          };
        })
        .filter((q) => q.question.length > 0 && q.options.length === 4);

      if (sanitized.length === 0) {
        res.status(502).json({
          error: 'Dữ liệu câu hỏi trả về chưa đầy đủ. Em hãy bấm tạo lại nhé.',
        });
        return;
      }

      res.json({
        chapterId: chapter.id,
        questions: sanitized,
      });
    } catch (err) {
      console.error('Gemini /api/quiz error:', err);
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
