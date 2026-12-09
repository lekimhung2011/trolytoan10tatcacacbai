import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  RotateCcw,
  Sigma,
  Square,
} from 'lucide-react';
import { ChapterData } from '../data/curriculum';
import { ChatMessage } from '../types';
import { MathContent } from './MathContent';

interface ChatTutorProps {
  chapter: ChapterData;
  messages: ChatMessage[];
  isStreaming: boolean;
  onSendMessage: (text: string) => void;
  onStopStreaming: () => void;
  onResetChat: () => void;
}

const QUICK_PROMPTS = [
  'Tóm tắt lý thuyết bài này',
  'Gợi ý hướng giải bài tập',
  'Cho 3 câu trắc nghiệm luyện tập',
];

const MATH_SYMBOLS = [
  { label: '√', insert: '\\sqrt{}' },
  { label: 'x²', insert: '^2' },
  { label: 'Phân số', insert: '\\frac{a}{b}' },
  { label: 'Δ', insert: '\\Delta' },
  { label: '≤', insert: '\\le ' },
  { label: '≥', insert: '\\ge ' },
  { label: '≠', insert: '\\ne ' },
  { label: '∈', insert: '\\in ' },
  { label: '⊂', insert: '\\subset ' },
  { label: '∀', insert: '\\forall ' },
  { label: '∃', insert: '\\exists ' },
  { label: '→', insert: '\\overrightarrow{AB}' },
  { label: '∠', insert: '\\widehat{A}' },
  { label: 'π', insert: '\\pi' },
];

export function ChatTutor({
  chapter,
  messages,
  isStreaming,
  onSendMessage,
  onStopStreaming,
  onResetChat,
}: ChatTutorProps) {
  const [input, setInput] = useState('');
  const [showSymbols, setShowSymbols] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isStreaming]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;
    onSendMessage(trimmed);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const trimmed = input.trim();
      if (!trimmed || isStreaming) return;
      onSendMessage(trimmed);
      setInput('');
    }
  };

  const insertSymbol = (symbol: string) => {
    const textarea = textareaRef.current;
    if (!textarea) {
      setInput((prev) => prev + symbol);
      return;
    }
    const start = textarea.selectionStart ?? input.length;
    const end = textarea.selectionEnd ?? input.length;
    const next = input.slice(0, start) + symbol + input.slice(end);
    setInput(next);
    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = start + symbol.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  };

  const lastMessage = messages[messages.length - 1];
  const showFollowUpActions =
    !isStreaming &&
    lastMessage?.role === 'model' &&
    !lastMessage.isError &&
    lastMessage.text.trim().length > 0;

  return (
    <section
      aria-label="Khung chat Trợ lý Toán 10 KNTT"
      className="flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden h-[660px] lg:h-[calc(100vh-120px)] lg:min-h-[600px]"
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5 bg-white">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Trợ lý Toán 10 KNTT</span>
            <span aria-hidden="true">·</span>
            <span>Tập {chapter.volume}</span>
            <span aria-hidden="true">·</span>
            <span>Chương {chapter.roman}</span>
          </div>
          <h1 className="font-display text-base font-semibold text-slate-900 truncate mt-0.5">
            {chapter.title}
          </h1>
        </div>

        <button
          type="button"
          onClick={onResetChat}
          disabled={messages.length === 0 && !isStreaming}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Làm mới
        </button>
      </div>

      {/* Chat Messages Area */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 space-y-5 bg-slate-50/60"
      >
        {messages.length === 0 ? (
          <div className="mx-auto max-w-xl py-4 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-sky-700">
                <BookOpen className="h-4 w-4 shrink-0" />
                <span>Trọng tâm Chương {chapter.roman} — Sách Kết nối tri thức</span>
              </div>
              <MathContent
                content={chapter.overview}
                className="text-sm text-slate-700"
              />
              <p className="text-xs leading-relaxed text-slate-500 border-t border-slate-100 pt-3">
                Khi em gửi một bài tập, trợ lý sẽ ưu tiên gợi ý từng bước (Bước 1, Bước 2...) để em tự tư duy trước, và chỉ trình bày lời giải đầy đủ khi em yêu cầu hoặc đã hoàn thành gợi ý.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="text-xs font-medium text-slate-500">
                Bài tập gợi ý để bắt đầu ngay
              </div>
              <MathContent
                content={chapter.sampleExercise}
                className="text-sm text-slate-800"
              />
              <div className="pt-1 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onSendMessage(chapter.sampleExercise)}
                  className="rounded-lg bg-sky-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-sky-800 transition-colors cursor-pointer"
                >
                  Thử giải bài này với gợi ý từng bước
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSendMessage(
                      `Tóm tắt lý thuyết và các công thức cần nhớ nhất trong Chương ${chapter.roman}: ${chapter.title}`,
                    )
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Tóm tắt lý thuyết chương
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              if (isUser) {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-xl bg-sky-700 px-4 py-3 text-white">
                      <MathContent
                        content={msg.text}
                        className="text-white [&_*]:text-white [&_code]:bg-sky-800 [&_code]:text-sky-50"
                      />
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex justify-start">
                  <div
                    className={`max-w-[94%] sm:max-w-[88%] rounded-xl border px-4 py-3.5 ${
                      msg.isError
                        ? 'border-red-200 bg-red-50 text-red-900'
                        : 'border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    <div className="mb-1.5 text-[11.5px] font-medium text-slate-500">
                      Trợ lý Toán 10 KNTT
                    </div>
                    {msg.text ? (
                      <MathContent content={msg.text} />
                    ) : (
                      <div className="text-sm text-slate-500">
                        Đang phân tích đề bài và chuẩn bị gợi ý...
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isStreaming && lastMessage?.role === 'model' && lastMessage.text && (
              <div className="text-xs text-slate-500 pl-1">
                Đang viết tiếp hướng dẫn...
              </div>
            )}

            {showFollowUpActions && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onSendMessage('Cho em xem lời giải đầy đủ chi tiết từng bước ạ.')
                  }
                  className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-800 hover:bg-sky-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Xem lời giải đầy đủ
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSendMessage('Gợi ý giúp em bước tiếp theo được không ạ?')
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Gợi ý bước tiếp theo
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSendMessage('Cho em thêm 1 bài tập tương tự để tự luyện nhé.')
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cho bài tương tự
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick Prompts & Input Composer */}
      <div className="border-t border-slate-200 bg-white p-3.5 sm:p-4 space-y-2.5">
        {/* Sample Quick Prompt Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isStreaming}
              onClick={() => onSendMessage(prompt)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Optional Math Symbol Toolbar */}
        {showSymbols && (
          <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2">
            <span className="text-[11px] font-medium text-slate-500 px-1">
              Chèn nhanh:
            </span>
            {MATH_SYMBOLS.map((sym) => (
              <button
                key={sym.label}
                type="button"
                onClick={() => insertSymbol(sym.insert)}
                className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:border-sky-300 hover:text-sky-800 transition-colors cursor-pointer"
              >
                {sym.label}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <button
            type="button"
            onClick={() => setShowSymbols((v) => !v)}
            title="Bảng kí hiệu toán học"
            aria-label="Mở bảng kí hiệu toán học"
            aria-pressed={showSymbols}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              showSymbols
                ? 'border-sky-300 bg-sky-50 text-sky-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Sigma className="h-4 w-4" />
          </button>

          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            placeholder="Nhập đề bài tập, câu hỏi lý thuyết hoặc công thức ($x^2 - 4x + 3 \le 0$)..."
            className="min-h-[44px] max-h-32 flex-1 resize-none rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
          />

          {isStreaming ? (
            <button
              type="button"
              onClick={onStopStreaming}
              aria-label="Dừng trả lời"
              className="flex h-11 px-3.5 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-slate-800 text-xs font-medium text-white hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Dừng
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Gửi câu hỏi"
              className="flex h-11 px-4 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-sky-700 text-sm font-medium text-white hover:bg-sky-800 disabled:bg-slate-200 disabled:text-slate-400 transition-colors cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
              <span className="hidden sm:inline">Gửi</span>
            </button>
          )}
        </form>
      </div>
    </section>
  );
}
