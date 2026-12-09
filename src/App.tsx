import { useCallback, useRef, useState } from 'react';
import { ChapterSidebar } from './components/ChapterSidebar';
import { ChatTutor } from './components/ChatTutor';
import { PracticePanel } from './components/PracticePanel';
import { TopBar } from './components/TopBar';
import { CURRICULUM_CHAPTERS, getChapterById } from './data/curriculum';
import {
  ChatMessage,
  QuizDifficulty,
  QuizQuestion,
  WorkspaceFocus,
} from './types';

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [selectedChapterId, setSelectedChapterId] = useState<string>('chuong-1');
  const [volumeFilter, setVolumeFilter] = useState<'all' | 1 | 2>('all');
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  // Desktop shows both Chat and Practice side by side; mobile switches cleanly via activeFocus
  const [activeFocus, setActiveFocus] = useState<WorkspaceFocus>('chat');
  const [rightPanelTab, setRightPanelTab] = useState<'practice' | 'formulas'>('practice');

  // Chat state per chapter
  const [chatByChapter, setChatByChapter] = useState<Record<string, ChatMessage[]>>({});
  const [streamingChapterId, setStreamingChapterId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Quiz state
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<QuizDifficulty>('basic');
  const [questionCount, setQuestionCount] = useState<3 | 5>(3);
  const [selectedLesson, setSelectedLesson] = useState<string>('');

  const activeChapter = getChapterById(selectedChapterId);
  const currentMessages = chatByChapter[selectedChapterId] ?? [];
  const isStreaming = streamingChapterId === selectedChapterId;

  const handleSelectChapter = (chapterId: string) => {
    if (chapterId === selectedChapterId) return;
    abortRef.current?.abort();
    setStreamingChapterId(null);
    setSelectedChapterId(chapterId);
    setSelectedLesson('');
    setQuestions([]);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setQuizError(null);
  };

  const handleSelectFocus = (focus: WorkspaceFocus) => {
    setActiveFocus(focus);
    if (focus === 'practice') {
      setRightPanelTab('practice');
    } else if (focus === 'formulas') {
      setRightPanelTab('formulas');
    }
  };

  const handleStopStreaming = () => {
    abortRef.current?.abort();
    setStreamingChapterId(null);
  };

  const handleResetChat = () => {
    abortRef.current?.abort();
    setStreamingChapterId(null);
    setChatByChapter((prev) => ({
      ...prev,
      [selectedChapterId]: [],
    }));
  };

  const sendChatMessage = useCallback(
    async (text: string) => {
      const targetChapterId = selectedChapterId;
      const trimmed = text.trim();
      if (!trimmed) return;

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const userMsg: ChatMessage = {
        id: createId(),
        role: 'user',
        text: trimmed,
      };
      const assistantId = createId();
      const placeholderMsg: ChatMessage = {
        id: assistantId,
        role: 'model',
        text: '',
      };

      const existingHistory = (chatByChapter[targetChapterId] ?? []).filter(
        (m) => !m.isError && m.text.trim().length > 0,
      );
      const apiMessages = [
        ...existingHistory.map((m) => ({ role: m.role, text: m.text })),
        { role: 'user' as const, text: trimmed },
      ];

      setChatByChapter((prev) => ({
        ...prev,
        [targetChapterId]: [...(prev[targetChapterId] ?? []), userMsg, placeholderMsg],
      }));
      setStreamingChapterId(targetChapterId);
      setActiveFocus('chat');

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chapterId: targetChapterId,
            messages: apiMessages,
          }),
          signal: controller.signal,
        });

        if (!res.ok) {
          let errText = 'Không thể kết nối tới Trợ lý Toán học.';
          try {
            const errJson = (await res.json()) as { error?: string };
            if (errJson.error) errText = errJson.error;
          } catch {
            // fallback to default message
          }
          setChatByChapter((prev) => ({
            ...prev,
            [targetChapterId]: (prev[targetChapterId] ?? []).map((m) =>
              m.id === assistantId ? { ...m, text: errText, isError: true } : m,
            ),
          }));
          setStreamingChapterId(null);
          return;
        }

        const reader = res.body?.getReader();
        if (!reader) {
          throw new Error('Luồng phản hồi không khả dụng.');
        }

        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine.startsWith('data:')) continue;
            const jsonStr = trimmedLine.slice(5).trim();
            if (!jsonStr) continue;

            try {
              const payload = JSON.parse(jsonStr) as {
                text?: string;
                done?: boolean;
                error?: string;
              };

              if (payload.error) {
                setChatByChapter((prev) => ({
                  ...prev,
                  [targetChapterId]: (prev[targetChapterId] ?? []).map((m) =>
                    m.id === assistantId
                      ? { ...m, text: payload.error ?? 'Có lỗi xảy ra.', isError: true }
                      : m,
                  ),
                }));
              } else if (payload.text) {
                setChatByChapter((prev) => ({
                  ...prev,
                  [targetChapterId]: (prev[targetChapterId] ?? []).map((m) =>
                    m.id === assistantId
                      ? { ...m, text: m.text + payload.text }
                      : m,
                  ),
                }));
              }
            } catch {
              // ignore partial frame
            }
          }
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          return;
        }
        setChatByChapter((prev) => ({
          ...prev,
          [targetChapterId]: (prev[targetChapterId] ?? []).map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  text: 'Kết nối bị gián đoạn. Em vui lòng gửi lại câu hỏi nhé.',
                  isError: true,
                }
              : m,
          ),
        }));
      } finally {
        setStreamingChapterId((curr) =>
          curr === targetChapterId ? null : curr,
        );
      }
    },
    [chatByChapter, selectedChapterId],
  );

  const generateQuiz = useCallback(
    async (overrideCount?: 3 | 5) => {
      const targetChapterId = selectedChapterId;
      const countToUse = overrideCount ?? questionCount;

      setRightPanelTab('practice');
      setActiveFocus('practice');
      setIsLoadingQuiz(true);
      setQuizError(null);
      setSelectedAnswers({});
      setIsSubmitted(false);

      try {
        const res = await fetch('/api/quiz', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chapterId: targetChapterId,
            count: countToUse,
            difficulty,
            lesson: selectedLesson,
          }),
        });

        const data = (await res.json()) as {
          questions?: QuizQuestion[];
          error?: string;
        };

        if (!res.ok || !Array.isArray(data.questions)) {
          setQuizError(
            data.error ?? 'Không thể tạo câu hỏi trắc nghiệm lúc này.',
          );
          return;
        }

        setQuestions(data.questions);
      } catch {
        setQuizError(
          'Mất kết nối tới máy chủ khi tạo câu hỏi. Em hãy thử lại nhé.',
        );
      } finally {
        setIsLoadingQuiz(false);
      }
    },
    [difficulty, questionCount, selectedChapterId, selectedLesson],
  );

  const handleSelectAnswer = (qIndex: number, optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [qIndex]: optionIndex,
    }));
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeFocus={activeFocus}
        onSelectFocus={handleSelectFocus}
        onOpenChapterDrawer={() => setIsMobileDrawerOpen(true)}
        onQuickGenerateQuiz={() => {
          setQuestionCount(3);
          void generateQuiz(3);
        }}
        isGeneratingQuiz={isLoadingQuiz}
      />

      {/* Mobile / Tablet Quick Chapter Strip + Mode Switcher */}
      <div className="lg:hidden border-b border-slate-200 bg-white px-4 py-2.5 space-y-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CURRICULUM_CHAPTERS.map((ch) => {
            const active = ch.id === selectedChapterId;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelectChapter(ch.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                Ch. {ch.roman} · Tập {ch.volume}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => handleSelectFocus('chat')}
            className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              activeFocus === 'chat'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600'
            }`}
          >
            Hỏi Trợ lý
          </button>
          <button
            type="button"
            onClick={() => handleSelectFocus('practice')}
            className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              activeFocus === 'practice'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600'
            }`}
          >
            Luyện tập
          </button>
          <button
            type="button"
            onClick={() => handleSelectFocus('formulas')}
            className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              activeFocus === 'formulas'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600'
            }`}
          >
            Công thức
          </button>
        </div>
      </div>

      {/* Main 3-Zone Workspace */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-4 sm:px-6 lg:py-5">
        <div className="flex flex-col lg:flex-row items-stretch gap-5">
          <ChapterSidebar
            selectedChapterId={selectedChapterId}
            volumeFilter={volumeFilter}
            onVolumeFilterChange={setVolumeFilter}
            onSelectChapter={handleSelectChapter}
            isMobileOpen={isMobileDrawerOpen}
            onCloseMobile={() => setIsMobileDrawerOpen(false)}
          />

          {/* Center Chat Tutor & Right Practice Deck */}
          <div className="min-w-0 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div
              className={`lg:col-span-7 ${
                activeFocus === 'chat' ? 'block' : 'hidden lg:block'
              }`}
            >
              <ChatTutor
                chapter={activeChapter}
                messages={currentMessages}
                isStreaming={isStreaming}
                onSendMessage={(text) => {
                  void sendChatMessage(text);
                }}
                onStopStreaming={handleStopStreaming}
                onResetChat={handleResetChat}
              />
            </div>

            <div
              className={`lg:col-span-5 ${
                activeFocus === 'practice' || activeFocus === 'formulas'
                  ? 'block'
                  : 'hidden lg:block'
              }`}
            >
              <PracticePanel
                chapter={activeChapter}
                activeTab={rightPanelTab}
                onTabChange={(tab) => {
                  setRightPanelTab(tab);
                  setActiveFocus(tab);
                }}
                questions={questions}
                selectedAnswers={selectedAnswers}
                isSubmitted={isSubmitted}
                isLoadingQuiz={isLoadingQuiz}
                quizError={quizError}
                difficulty={difficulty}
                questionCount={questionCount}
                selectedLesson={selectedLesson}
                onDifficultyChange={setDifficulty}
                onQuestionCountChange={setQuestionCount}
                onSelectedLessonChange={setSelectedLesson}
                onGenerateQuiz={() => {
                  void generateQuiz();
                }}
                onSelectAnswer={handleSelectAnswer}
                onSubmitQuiz={() => setIsSubmitted(true)}
                onAskTutor={(prompt) => {
                  void sendChatMessage(prompt);
                }}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
