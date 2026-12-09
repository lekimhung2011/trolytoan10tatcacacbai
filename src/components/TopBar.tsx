import { WorkspaceFocus } from '../types';

interface TopBarProps {
  activeFocus: WorkspaceFocus;
  onSelectFocus: (focus: WorkspaceFocus) => void;
  onOpenChapterDrawer: () => void;
  onQuickGenerateQuiz: () => void;
  isGeneratingQuiz: boolean;
}

export function TopBar({
  activeFocus,
  onSelectFocus,
  onOpenChapterDrawer,
  onQuickGenerateQuiz,
  isGeneratingQuiz,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectFocus('chat');
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded"
        >
          Toán 10 KNTT
        </a>

        {/* Zone 2: Concise Single-Line Nav Links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={onOpenChapterDrawer}
            className="lg:hidden py-1.5 text-slate-600 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Chọn chương
          </button>
          <button
            type="button"
            onClick={() => onSelectFocus('chat')}
            className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeFocus === 'chat'
                ? 'text-sky-700 font-semibold underline underline-offset-8 decoration-2'
                : 'text-slate-600 hover:text-slate-900 hover:underline underline-offset-8'
            }`}
          >
            Hỏi Trợ lý
          </button>
          <button
            type="button"
            onClick={() => onSelectFocus('practice')}
            className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeFocus === 'practice'
                ? 'text-sky-700 font-semibold underline underline-offset-8 decoration-2'
                : 'text-slate-600 hover:text-slate-900 hover:underline underline-offset-8'
            }`}
          >
            Luyện tập nhanh
          </button>
          <button
            type="button"
            onClick={() => onSelectFocus('formulas')}
            className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeFocus === 'formulas'
                ? 'text-sky-700 font-semibold underline underline-offset-8 decoration-2'
                : 'text-slate-600 hover:text-slate-900 hover:underline underline-offset-8'
            }`}
          >
            Công thức SGK
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenChapterDrawer}
            className="md:hidden px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            9 Chương
          </button>
          <button
            type="button"
            onClick={onQuickGenerateQuiz}
            disabled={isGeneratingQuiz}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            {isGeneratingQuiz ? 'Đang tạo đề...' : 'Tạo đề nhanh'}
          </button>
        </div>
      </div>
    </header>
  );
}
