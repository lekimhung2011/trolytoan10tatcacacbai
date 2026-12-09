import { X } from 'lucide-react';
import { ChapterData, CURRICULUM_CHAPTERS } from '../data/curriculum';

interface ChapterSidebarProps {
  selectedChapterId: string;
  volumeFilter: 'all' | 1 | 2;
  onVolumeFilterChange: (vol: 'all' | 1 | 2) => void;
  onSelectChapter: (chapterId: string) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function ChapterSidebar({
  selectedChapterId,
  volumeFilter,
  onVolumeFilterChange,
  onSelectChapter,
  isMobileOpen,
  onCloseMobile,
}: ChapterSidebarProps) {
  const volume1Chapters = CURRICULUM_CHAPTERS.filter((c) => c.volume === 1);
  const volume2Chapters = CURRICULUM_CHAPTERS.filter((c) => c.volume === 2);

  const showVol1 = volumeFilter === 'all' || volumeFilter === 1;
  const showVol2 = volumeFilter === 'all' || volumeFilter === 2;

  const renderChapterButton = (chapter: ChapterData) => {
    const isActive = chapter.id === selectedChapterId;
    return (
      <button
        key={chapter.id}
        type="button"
        onClick={() => {
          onSelectChapter(chapter.id);
          onCloseMobile();
        }}
        className={`w-full text-left rounded-lg border px-3 py-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
          isActive
            ? 'border-sky-300 bg-sky-50 text-slate-900'
            : 'border-transparent bg-transparent text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'
        }`}
      >
        <div className="flex items-baseline gap-2.5">
          <span
            className={`font-display text-xs font-bold tabular-nums shrink-0 ${
              isActive ? 'text-sky-700' : 'text-slate-400'
            }`}
          >
            Ch. {chapter.roman}
          </span>
          <div className="min-w-0 flex-1">
            <div
              className={`text-[13.5px] leading-snug ${
                isActive ? 'font-semibold text-slate-900' : 'font-medium text-slate-800'
              }`}
            >
              {chapter.title}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[11.5px] text-slate-500 tabular-nums">
              <span>Tập {chapter.volume}</span>
              <span aria-hidden="true">·</span>
              <span>{chapter.lessons.length} bài học</span>
            </div>
          </div>
        </div>
      </button>
    );
  };

  const sidebarBody = (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-semibold text-slate-900">
            Mục lục SGK Toán 10 KNTT
          </h2>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Đóng danh sách chương"
            className="lg:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Volume Segmented Filter */}
        <div
          role="group"
          aria-label="Lọc theo tập sách"
          className="mt-3 grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1"
        >
          <button
            type="button"
            onClick={() => onVolumeFilterChange('all')}
            className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              volumeFilter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tất cả (9)
          </button>
          <button
            type="button"
            onClick={() => onVolumeFilterChange(1)}
            className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              volumeFilter === 1
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tập 1 (5)
          </button>
          <button
            type="button"
            onClick={() => onVolumeFilterChange(2)}
            className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              volumeFilter === 2
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tập 2 (4)
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-5">
        {showVol1 && (
          <section aria-label="Sách giáo khoa Tập 1">
            <div className="px-3 pb-1.5 text-xs font-semibold text-slate-500">
              Tập 1 — Chương I đến V
            </div>
            <div className="space-y-1">
              {volume1Chapters.map(renderChapterButton)}
            </div>
          </section>
        )}

        {showVol2 && (
          <section aria-label="Sách giáo khoa Tập 2">
            <div className="px-3 pb-1.5 text-xs font-semibold text-slate-500">
              Tập 2 — Chương VI đến IX
            </div>
            <div className="space-y-1">
              {volume2Chapters.map(renderChapterButton)}
            </div>
          </section>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Rail */}
      <aside className="hidden lg:flex lg:w-[290px] xl:w-[310px] shrink-0 flex-col rounded-xl border border-slate-200 bg-white overflow-hidden">
        {sidebarBody}
      </aside>

      {/* Mobile / Tablet Drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Chọn chương Toán 10 KNTT"
        >
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-white border-r border-slate-200">
            {sidebarBody}
          </div>
        </div>
      )}
    </>
  );
}
