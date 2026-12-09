import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { ChapterData } from '../data/curriculum';
import { QuizDifficulty, QuizQuestion } from '../types';
import { MathContent } from './MathContent';

interface PracticePanelProps {
  chapter: ChapterData;
  activeTab: 'practice' | 'formulas';
  onTabChange: (tab: 'practice' | 'formulas') => void;
  questions: QuizQuestion[];
  selectedAnswers: Record<number, number>;
  isSubmitted: boolean;
  isLoadingQuiz: boolean;
  quizError: string | null;
  difficulty: QuizDifficulty;
  questionCount: 3 | 5;
  selectedLesson: string;
  onDifficultyChange: (d: QuizDifficulty) => void;
  onQuestionCountChange: (c: 3 | 5) => void;
  onSelectedLessonChange: (lesson: string) => void;
  onGenerateQuiz: () => void;
  onSelectAnswer: (qIndex: number, optionIndex: number) => void;
  onSubmitQuiz: () => void;
  onAskTutor: (prompt: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function PracticePanel({
  chapter,
  activeTab,
  onTabChange,
  questions,
  selectedAnswers,
  isSubmitted,
  isLoadingQuiz,
  quizError,
  difficulty,
  questionCount,
  selectedLesson,
  onDifficultyChange,
  onQuestionCountChange,
  onSelectedLessonChange,
  onGenerateQuiz,
  onSelectAnswer,
  onSubmitQuiz,
  onAskTutor,
}: PracticePanelProps) {
  const [expandedOptions, setExpandedOptions] = useState<Record<number, boolean>>({});

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = isSubmitted
    ? questions.reduce((acc, q, idx) => {
        return acc + (selectedAnswers[idx] === q.correctIndex ? 1 : 0);
      }, 0)
    : 0;
  const scorePercent =
    isSubmitted && questions.length > 0
      ? Math.round((correctCount / questions.length) * 100)
      : 0;

  const toggleOptionBreakdown = (idx: number) => {
    setExpandedOptions((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      aria-label="Khu vực luyện tập và công thức"
      className="flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden h-[660px] lg:h-[calc(100vh-120px)] lg:min-h-[600px]"
    >
      {/* Tab Bar */}
      <div className="border-b border-slate-200 px-4 py-3 bg-white">
        <div
          role="tablist"
          aria-label="Chế độ học tập"
          className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'practice'}
            onClick={() => onTabChange('practice')}
            className={`rounded-md px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'practice'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Luyện tập nhanh
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'formulas'}
            onClick={() => onTabChange('formulas')}
            className={`rounded-md px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'formulas'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Công thức trọng tâm
          </button>
        </div>
      </div>

      {activeTab === 'practice' ? (
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Quiz Configuration Controls */}
          <div className="border-b border-slate-200 bg-slate-50/70 px-4 py-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5">
                <button
                  type="button"
                  onClick={() => onDifficultyChange('basic')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    difficulty === 'basic'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Cơ bản
                </button>
                <button
                  type="button"
                  onClick={() => onDifficultyChange('advanced')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    difficulty === 'advanced'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Vận dụng
                </button>
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5 tabular-nums">
                <button
                  type="button"
                  onClick={() => onQuestionCountChange(3)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    questionCount === 3
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  3 câu
                </button>
                <button
                  type="button"
                  onClick={() => onQuestionCountChange(5)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    questionCount === 5
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  5 câu
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="lesson-select" className="sr-only">
                Chọn bài học trong chương
              </label>
              <select
                id="lesson-select"
                value={selectedLesson}
                onChange={(e) => onSelectedLessonChange(e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-700 focus:border-sky-500 focus:outline-none"
              >
                <option value="">Toàn bộ Chương {chapter.roman}</option>
                {chapter.lessons.map((lesson) => (
                  <option key={lesson} value={lesson}>
                    {lesson}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={onGenerateQuiz}
                disabled={isLoadingQuiz}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-sky-800 disabled:opacity-55 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isLoadingQuiz ? 'animate-spin' : ''}`}
                />
                {questions.length > 0 ? 'Đề mới' : 'Tạo câu hỏi'}
              </button>
            </div>
          </div>

          {/* Quiz Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {quizError && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs leading-relaxed text-red-900">
                {quizError}
              </div>
            )}

            {isLoadingQuiz ? (
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-slate-200 p-4 space-y-3 animate-pulse"
                  >
                    <div className="h-3 w-1/3 rounded bg-slate-200" />
                    <div className="h-4 w-5/6 rounded bg-slate-200" />
                    <div className="space-y-2 pt-1">
                      <div className="h-9 rounded-lg bg-slate-100" />
                      <div className="h-9 rounded-lg bg-slate-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : questions.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center px-4 py-8">
                <div className="max-w-sm space-y-3">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Luyện tập trắc nghiệm Chương {chapter.roman}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Chọn mức độ Cơ bản hoặc Vận dụng rồi bấm tạo đề. Hệ thống sẽ chấm điểm tự động và giải thích chi tiết từng đáp án A, B, C, D.
                  </p>
                  <button
                    type="button"
                    onClick={onGenerateQuiz}
                    className="mt-2 inline-flex items-center justify-center rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-800 transition-colors cursor-pointer"
                  >
                    Tạo {questionCount} câu trắc nghiệm ngay
                  </button>
                </div>
              </div>
            ) : (
              questions.map((q, qIdx) => {
                const chosen = selectedAnswers[qIdx];
                const isCorrect = chosen === q.correctIndex;
                const isBreakdownOpen = expandedOptions[qIdx] ?? true;

                return (
                  <article
                    key={`${qIdx}-${q.question.slice(0, 16)}`}
                    className="rounded-xl border border-slate-200 bg-white p-4 space-y-3.5"
                  >
                    {/* Clean unboxed question metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-500 tabular-nums">
                        <span className="font-semibold text-slate-800">
                          Câu {qIdx + 1}/{questions.length}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{q.lessonTag}</span>
                      </div>

                      {isSubmitted && (
                        <div
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            isCorrect ? 'text-emerald-700' : 'text-red-700'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="h-4 w-4" />
                              <span>Đúng</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4" />
                              <span>
                                Chưa đúng (Đáp án {OPTION_LETTERS[q.correctIndex]})
                              </span>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    <MathContent content={q.question} className="text-[14.5px]" />

                    {/* Options */}
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isRightOption = optIdx === q.correctIndex;

                        let optionStyle =
                          'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50';
                        if (!isSubmitted && isSelected) {
                          optionStyle =
                            'border-sky-600 bg-sky-50/80 text-slate-900';
                        } else if (isSubmitted) {
                          if (isRightOption) {
                            optionStyle =
                              'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                          } else if (isSelected && !isRightOption) {
                            optionStyle =
                              'border-red-400 bg-red-50/70 text-red-950';
                          } else {
                            optionStyle = 'border-slate-200 bg-slate-50/50 text-slate-600';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={isSubmitted}
                            onClick={() => onSelectAnswer(qIdx, optIdx)}
                            className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors min-h-[44px] ${
                              isSubmitted ? 'cursor-default' : 'cursor-pointer'
                            } ${optionStyle}`}
                          >
                            <span
                              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold tabular-nums ${
                                isSubmitted && isRightOption
                                  ? 'bg-emerald-600 text-white'
                                  : isSubmitted && isSelected && !isRightOption
                                    ? 'bg-red-600 text-white'
                                    : isSelected
                                      ? 'bg-sky-700 text-white'
                                      : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {OPTION_LETTERS[optIdx]}
                            </span>
                            <div className="min-w-0 flex-1 pt-0.5">
                              <MathContent
                                content={opt}
                                className="text-sm [&_p]:mb-0"
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Detailed Explanation & Per-Option Breakdown after Submit */}
                    {isSubmitted && (
                      <div className="border-t border-slate-200 pt-3.5 space-y-3">
                        <div>
                          <div className="text-xs font-semibold text-slate-900 mb-1">
                            Lời giải chi tiết
                          </div>
                          <MathContent
                            content={q.explanation}
                            className="text-[13.5px] text-slate-700"
                          />
                        </div>

                        {q.optionExplanations.length > 0 && (
                          <div>
                            <button
                              type="button"
                              onClick={() => toggleOptionBreakdown(qIdx)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
                            >
                              {isBreakdownOpen ? (
                                <>
                                  <ChevronUp className="h-3.5 w-3.5" />
                                  Ẩn giải thích từng đáp án
                                </>
                              ) : (
                                <>
                                  <ChevronDown className="h-3.5 w-3.5" />
                                  Xem giải thích từng đáp án A, B, C, D
                                </>
                              )}
                            </button>

                            {isBreakdownOpen && (
                              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                                {q.optionExplanations.map((exp, eIdx) => (
                                  <li
                                    key={eIdx}
                                    className="flex items-start gap-2 rounded-lg bg-slate-50 px-2.5 py-2"
                                  >
                                    <span
                                      className={`font-semibold shrink-0 ${
                                        eIdx === q.correctIndex
                                          ? 'text-emerald-700'
                                          : 'text-slate-600'
                                      }`}
                                    >
                                      {OPTION_LETTERS[eIdx]}:
                                    </span>
                                    <MathContent
                                      content={exp}
                                      className="text-xs [&_p]:mb-0"
                                    />
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )}

                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              onAskTutor(
                                `Em cần hỏi thêm về câu trắc nghiệm này:\n"${q.question}"\nCác đáp án: A. ${q.options[0]} | B. ${q.options[1]} | C. ${q.options[2]} | D. ${q.options[3]}.\nGiải thích thêm giúp em chỗ dễ nhầm lẫn được không ạ?`,
                              )
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-sky-700 transition-colors cursor-pointer"
                          >
                            <HelpCircle className="h-3.5 w-3.5" />
                            Hỏi Trợ lý thêm về câu này
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>

          {/* Sticky Footer for Submit / Score */}
          {questions.length > 0 && (
            <div className="border-t border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-3">
              {!isSubmitted ? (
                <>
                  <span className="text-xs text-slate-600 tabular-nums">
                    Đã chọn {answeredCount}/{questions.length} câu
                  </span>
                  <button
                    type="button"
                    disabled={answeredCount === 0}
                    onClick={onSubmitQuiz}
                    className="rounded-lg bg-sky-700 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-sky-800 disabled:bg-slate-200 disabled:text-slate-400 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Nộp bài &amp; Chấm điểm
                  </button>
                </>
              ) : (
                <>
                  <div className="text-xs sm:text-sm font-semibold text-slate-900 tabular-nums">
                    Kết quả: {correctCount}/{questions.length} câu đúng ({scorePercent}%)
                  </div>
                  <button
                    type="button"
                    onClick={onGenerateQuiz}
                    disabled={isLoadingQuiz}
                    className="rounded-lg border border-sky-700 bg-white px-3.5 py-2 text-xs font-medium text-sky-700 hover:bg-sky-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Làm đề mới
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Textbook Core Formulas & Theorems Tab */
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          <div>
            <div className="text-xs font-medium text-slate-500">
              Danh sách bài học · Tập {chapter.volume}
            </div>
            <h3 className="font-display text-base font-semibold text-slate-900 mt-0.5">
              Chương {chapter.roman}: {chapter.title}
            </h3>
            <ul className="mt-2.5 space-y-1 text-sm text-slate-700">
              {chapter.lessons.map((lesson) => (
                <li key={lesson} className="flex items-baseline gap-2">
                  <span className="text-sky-700 font-semibold" aria-hidden="true">
                    ·
                  </span>
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-3.5">
            <div className="text-xs font-semibold text-slate-500">
              Công thức &amp; Định lí trọng tâm SGK KNTT
            </div>

            {chapter.formulas.map((formula) => (
              <div
                key={formula.title}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-display text-sm font-semibold text-slate-900">
                    {formula.title}
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      onAskTutor(
                        `Giải thích rõ công thức "${formula.title}" ($${formula.latex}$) và cho em 1 ví dụ minh họa ngắn gọn theo SGK KNTT nhé.`,
                      )
                    }
                    className="text-xs font-medium text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Hỏi ví dụ
                  </button>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                  <MathContent content={`$$${formula.latex}$$`} />
                </div>
                <MathContent
                  content={formula.note}
                  className="text-xs text-slate-600"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
