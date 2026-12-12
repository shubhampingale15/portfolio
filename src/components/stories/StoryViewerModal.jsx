import React, { useEffect, useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Pause, Play, ExternalLink } from 'lucide-react';

export function StoryViewerModal({
  stories = [],
  initialStoryIndex = 0,
  profileHandle,
  onClose,
  onMarkSeen,
}) {
  const [storyIndex, setStoryIndex] = useState(initialStoryIndex);
  const [slideIndex, setSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentStory = stories[storyIndex];
  const slides = currentStory?.slides || [];
  const currentSlide = slides[slideIndex];
  const duration = currentSlide?.durationMs || 5000;

  useEffect(() => {
    if (currentStory?.id && onMarkSeen) {
      onMarkSeen(currentStory.id);
    }
  }, [currentStory?.id, onMarkSeen]);

  const goNext = useCallback(() => {
    setProgress(0);
    if (slideIndex < slides.length - 1) {
      setSlideIndex((s) => s + 1);
    } else if (storyIndex < stories.length - 1) {
      setStoryIndex((i) => i + 1);
      setSlideIndex(0);
    } else {
      onClose();
    }
  }, [slideIndex, slides.length, storyIndex, stories.length, onClose]);

  const goPrev = useCallback(() => {
    setProgress(0);
    if (slideIndex > 0) {
      setSlideIndex((s) => s - 1);
    } else if (storyIndex > 0) {
      const prevStory = stories[storyIndex - 1];
      setStoryIndex((i) => i - 1);
      setSlideIndex(Math.max(0, (prevStory?.slides?.length || 1) - 1));
    }
  }, [slideIndex, storyIndex, stories]);

  useEffect(() => {
    if (isPaused || !currentSlide) return;
    const stepMs = 50;
    const increment = (stepMs / duration) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => (prev + increment >= 100 ? 100 : prev + increment));
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [isPaused, duration, currentSlide, storyIndex, slideIndex]);

  useEffect(() => {
    if (progress >= 100) {
      goNext();
    }
  }, [progress, goNext]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev, onClose]);

  if (!currentStory || !currentSlide) return null;

  const isMediaSlide =
    (currentSlide.type === 'image' || currentSlide.type === 'video') &&
    currentSlide.mediaUrl;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Story viewer: ${currentStory.label}`}
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-0 sm:p-6"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        aria-label="Previous story"
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white mr-4 transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div
        className={`relative w-full h-full sm:h-[85vh] sm:max-w-[420px] sm:rounded-2xl overflow-hidden ${
          isMediaSlide
            ? 'bg-neutral-950'
            : `bg-gradient-to-br ${currentSlide.bgGradient || 'from-neutral-900 to-black'}`
        } text-white flex flex-col justify-between select-none shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={() => setIsPaused(true)}
        onPointerUp={() => setIsPaused(false)}
        onPointerLeave={() => setIsPaused(false)}
      >
        {/* Top Progress Bars + Header */}
        <div className="relative z-20 p-3 pt-4 bg-gradient-to-b from-black/75 via-black/40 to-transparent">
          <div className="flex gap-1.5 mb-3">
            {slides.map((_, idx) => {
              const width =
                idx < slideIndex ? 100 : idx === slideIndex ? progress : 0;
              return (
                <div
                  key={idx}
                  className="h-0.5 flex-1 bg-white/30 rounded-full overflow-hidden"
                >
                  <div
                    className="h-full bg-white transition-[width] duration-75 ease-linear"
                    style={{ width: `${width}%` }}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {currentStory.avatar ? (
                <img
                  src={currentStory.avatar}
                  alt={currentStory.label}
                  className="w-8 h-8 rounded-full object-cover border border-white/30"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-xs font-bold">
                  SP
                </div>
              )}
              <div className="leading-tight">
                <p className="text-sm font-semibold">{currentStory.label}</p>
                <p className="text-[11px] text-white/75">@{profileHandle}</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPaused((p) => !p);
                }}
                aria-label={isPaused ? 'Resume story' : 'Pause story'}
                className="p-2 rounded-full hover:bg-white/15"
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                aria-label="Close story viewer"
                className="p-2 rounded-full hover:bg-white/15"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tap Left / Right Navigation Zones */}
        <div className="absolute inset-0 z-10 flex">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="w-1/3 h-full cursor-pointer focus:outline-none"
          />
          <button
            type="button"
            aria-label="Next slide"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="w-2/3 h-full cursor-pointer focus:outline-none"
          />
        </div>

        {/* Slide Content */}
        {isMediaSlide ? (
          <div className="absolute inset-0 z-0 flex items-center justify-center bg-black">
            {currentSlide.type === 'image' ? (
              <img
                src={currentSlide.mediaUrl}
                alt={currentSlide.headline || currentStory.label}
                className="w-full h-full object-contain"
              />
            ) : (
              <video
                src={currentSlide.mediaUrl}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-contain"
              />
            )}
          </div>
        ) : (
          <div className="relative z-0 flex-1 flex flex-col items-center justify-center px-7 text-center">
            <div className="space-y-3 bg-black/25 backdrop-blur-[2px] rounded-2xl p-6 border border-white/15">
              {currentSlide.headline && (
                <h2 className="text-2xl font-bold leading-tight">{currentSlide.headline}</h2>
              )}
              {currentSlide.body && (
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {currentSlide.body}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Bottom Caption / CTA */}
        <div className="relative z-20 p-4 pb-6 bg-gradient-to-t from-black/85 via-black/50 to-transparent space-y-2">
          {isMediaSlide && (currentSlide.headline || currentSlide.body) && (
            <div className="text-left space-y-0.5">
              {currentSlide.headline && (
                <h2 className="text-base font-bold leading-snug">{currentSlide.headline}</h2>
              )}
              {currentSlide.body && (
                <p className="text-xs text-white/85 leading-relaxed">{currentSlide.body}</p>
              )}
            </div>
          )}

          <div className="text-center">
            {currentSlide.ctaUrl ? (
              <a
                href={currentSlide.ctaUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-900 text-xs font-semibold hover:bg-neutral-100 transition-colors"
              >
                Learn more
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <p className="text-[11px] text-white/65">
                Tap left/right or use arrow keys • Hold or Space to pause
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        aria-label="Next story"
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white ml-4 transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}
