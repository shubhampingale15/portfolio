import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Layers,
  GraduationCap,
  Trophy,
  Users,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

const ICON_MAP = {
  briefcase: Briefcase,
  layers: Layers,
  'graduation-cap': GraduationCap,
  trophy: Trophy,
  users: Users,
};

export function HighlightsRow({ highlights = [], externalIndex = null, onClearExternal }) {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (externalIndex !== null && externalIndex !== undefined) {
      setActiveIndex(externalIndex);
      if (onClearExternal) onClearExternal();
    }
  }, [externalIndex, onClearExternal]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i < highlights.length - 1 ? i + 1 : 0));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i > 0 ? i - 1 : highlights.length - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, highlights.length]);

  if (!highlights.length) return null;

  const activeHighlight = activeIndex !== null ? highlights[activeIndex] : null;

  return (
    <>
      <section aria-label="CV Highlights" className="py-4 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-5 sm:gap-8 overflow-x-auto no-scrollbar pb-1">
          {highlights.map((hl, idx) => {
            const Icon = ICON_MAP[hl.icon] || Sparkles;
            return (
              <button
                key={hl.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group flex flex-col items-center gap-2 flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent rounded-xl p-1"
              >
                <div className="w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-full p-[2px] border border-neutral-300 dark:border-neutral-700 group-hover:border-neutral-500 transition-colors">
                  <div className="w-full h-full rounded-full bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center">
                    <Icon
                      className="w-6 h-6 sm:w-7 sm:h-7 text-neutral-700 dark:text-neutral-200 group-hover:scale-105 transition-transform"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200 max-w-[76px] truncate">
                  {hl.title}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Highlight Viewer Modal */}
      {activeHighlight && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeHighlight.title} highlight`}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Progress indicator */}
            <div className="flex gap-1.5 px-4 pt-3">
              {highlights.map((hl, idx) => (
                <div
                  key={hl.id}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    idx <= activeIndex
                      ? 'bg-ig-accent'
                      : 'bg-neutral-200 dark:bg-neutral-800'
                  }`}
                />
              ))}
            </div>

            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-2.5">
                {React.createElement(ICON_MAP[activeHighlight.icon] || Sparkles, {
                  className: 'w-5 h-5 text-ig-accent',
                  'aria-hidden': 'true',
                })}
                <h2 className="text-base font-semibold">{activeHighlight.title}</h2>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) => (i > 0 ? i - 1 : highlights.length - 1))
                  }
                  aria-label="Previous highlight"
                  className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) => (i < highlights.length - 1 ? i + 1 : 0))
                  }
                  aria-label="Next highlight"
                  className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close highlight"
                  className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Highlight Items */}
            <div className="p-5 space-y-5">
              {activeHighlight.items?.map((item, idx) => (
                <article
                  key={idx}
                  className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 space-y-2 bg-neutral-50/70 dark:bg-neutral-900/50"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-sm">{item.role}</h3>
                    {item.period && (
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">
                        {item.period}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-ig-accent">{item.org}</p>
                  {item.summary && (
                    <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      {item.summary}
                    </p>
                  )}
                  {item.bullets && (
                    <ul className="list-disc pl-4 space-y-1 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {item.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
