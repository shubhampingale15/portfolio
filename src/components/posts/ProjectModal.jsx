import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Bookmark,
  Github,
  ExternalLink,
  FileText,
  Send,
} from 'lucide-react';

export function ProjectModal({
  project,
  profileHandle,
  isAppreciated,
  isBookmarked,
  comments = [],
  onToggleAppreciate,
  onToggleBookmark,
  onAddComment,
  onClose,
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [noteInput, setNoteInput] = useState('');

  const media = project?.media?.length
    ? project.media
    : [{ url: '', alt: project?.title || 'Project', caption: '' }];

  useEffect(() => {
    setSlideIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && media.length > 1) {
        setSlideIdx((i) => (i + 1) % media.length);
      }
      if (e.key === 'ArrowLeft' && media.length > 1) {
        setSlideIdx((i) => (i - 1 + media.length) % media.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, media.length, onClose]);

  if (!project) return null;

  const currentSlide = media[slideIdx] || media[0];
  const hasLinks =
    project.links?.github || project.links?.demo || project.links?.caseStudy;

  const handleSubmitNote = (e) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed || !onAddComment) return;
    onAddComment(project.id, trimmed);
    setNoteInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${project.title}`}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Media Carousel */}
        <div className="relative md:w-1/2 aspect-square md:aspect-auto md:min-h-[480px] bg-neutral-950 flex items-center justify-center overflow-hidden">
          {currentSlide.url ? (
            <img
              src={currentSlide.url}
              alt={currentSlide.alt || project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${
                project.accentGradient || 'from-indigo-600 to-purple-700'
              } p-8 flex flex-col justify-between text-white`}
            >
              <span className="inline-block self-start px-2.5 py-1 rounded-full bg-white/20 text-xs font-semibold uppercase tracking-wider">
                {project.category}
              </span>
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-white/85">
                  {currentSlide.caption || project.role}
                </p>
              </div>
              <p className="text-xs text-white/70">{project.period}</p>
            </div>
          )}

          {media.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((i) => (i - 1 + media.length) % media.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/50 hover:bg-black/70 text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIdx((i) => (i + 1) % media.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/50 hover:bg-black/70 text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
                {media.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlideIdx(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === slideIdx ? 'bg-white' : 'bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right: Project Details & Engagement */}
        <div className="md:w-1/2 flex flex-col max-h-[55vh] md:max-h-[90vh]">
          {/* Author Header */}
          <div className="flex items-center gap-3 px-5 py-3.5 border-b border-neutral-200 dark:border-neutral-800 pr-12">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
              SP
            </div>
            <div className="leading-tight min-w-0">
              <p className="text-sm font-semibold truncate">{profileHandle}</p>
              <p className="text-xs text-neutral-500 truncate">
                {project.role} • {project.period}
              </p>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 text-sm">
            <div>
              <h2 className="text-base font-bold mb-1">{project.title}</h2>
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {project.summary}
              </p>
            </div>

            {project.impactMetrics?.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Key Impact
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-xs text-neutral-700 dark:text-neutral-300">
                  {project.impactMetrics.map((metric, idx) => (
                    <li key={idx}>{metric}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.techStack?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                  >
                    #{tag.replace(/\s+/g, '')}
                  </span>
                ))}
              </div>
            )}

            {/* Links */}
            <div className="flex flex-wrap gap-2 pt-1">
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-black text-xs font-semibold"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
              )}
              {project.links?.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ig-accent text-white text-xs font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Demo
                </a>
              )}
              {project.links?.caseStudy && (
                <a
                  href={project.links.caseStudy}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs font-semibold"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Case Study
                </a>
              )}
              {!hasLinks && (
                <span className="text-xs text-neutral-400">
                  Add GitHub, Demo, or Case Study URLs in public/data/projects.json
                </span>
              )}
            </div>

            {/* Local Notes / Comments */}
            {comments.length > 0 && (
              <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                {comments.map((c, idx) => (
                  <p key={idx} className="text-xs">
                    <span className="font-semibold mr-1.5">visitor</span>
                    <span className="text-neutral-700 dark:text-neutral-300">{c}</span>
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Engagement Bar + Local Note Input */}
          <div className="border-t border-neutral-200 dark:border-neutral-800 px-5 py-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => onToggleAppreciate(project.id)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent rounded"
              >
                <Heart
                  className={`w-6 h-6 transition-transform active:scale-125 ${
                    isAppreciated
                      ? 'fill-ig-like text-ig-like'
                      : 'text-neutral-800 dark:text-neutral-200'
                  }`}
                />
                <span className="text-xs">
                  {isAppreciated ? 'Appreciated' : 'Appreciate'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(project.id)}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark project'}
                className="p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent rounded"
              >
                <Bookmark
                  className={`w-6 h-6 ${
                    isBookmarked
                      ? 'fill-neutral-900 dark:fill-white text-neutral-900 dark:text-white'
                      : 'text-neutral-800 dark:text-neutral-200'
                  }`}
                />
              </button>
            </div>

            <form onSubmit={handleSubmitNote} className="flex items-center gap-2">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Add a local note or feedback..."
                aria-label="Add a local note"
                className="flex-1 bg-transparent text-xs py-1.5 focus:outline-none placeholder:text-neutral-400"
              />
              <button
                type="submit"
                disabled={!noteInput.trim()}
                aria-label="Post note"
                className="text-ig-accent disabled:opacity-40 p-1"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
