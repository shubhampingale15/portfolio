import React, { useState } from 'react';
import {
  BadgeCheck,
  Heart,
  Bookmark,
  Share2,
  Check,
  BookOpen,
} from 'lucide-react';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function FeedCard({
  post,
  profile,
  isAppreciated,
  isBookmarked,
  onToggleAppreciate,
  onToggleBookmark,
}) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      const shareText = `${post.caption} — ${profile?.name || 'Shubham Pingale'}`;
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <article className="border-b border-neutral-200 dark:border-neutral-800 pb-6">
      {/* Author Header */}
      <header className="flex items-center justify-between py-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="story-ring p-[2px] rounded-full flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-white dark:bg-[#0C1014] p-[1.5px]">
              {profile?.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile?.name || 'Shubham Pingale'}
                  className="w-full h-full rounded-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center text-white text-[11px] font-bold">
                  {profile?.avatarFallbackInitials || 'SP'}
                </div>
              )}
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold truncate">
                {profile?.handle || 'shubham.pingale'}
              </span>
              {profile?.verified && (
                <BadgeCheck
                  className="w-3.5 h-3.5 text-ig-accent flex-shrink-0"
                  aria-label="Verified"
                />
              )}
              <span className="text-xs text-neutral-400">•</span>
              <time
                dateTime={post.date}
                className="text-xs text-neutral-500 dark:text-neutral-400"
              >
                {formatDate(post.date)}
              </time>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {post.topic} {post.readTime ? `• ${post.readTime}` : ''}
            </p>
          </div>
        </div>
      </header>

      {/* Media Area */}
      <div className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
        {post.mediaUrl ? (
          <img
            src={post.mediaUrl}
            alt={post.mediaAlt || post.caption}
            loading="lazy"
            className="w-full aspect-[4/3] object-cover"
          />
        ) : (
          <div
            className={`w-full aspect-[4/3] bg-gradient-to-br ${
              post.accentGradient || 'from-indigo-600 to-blue-700'
            } p-6 sm:p-8 flex flex-col justify-between text-white`}
          >
            <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              {post.topic || 'Note'}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold leading-snug">
              {post.caption}
            </h2>
            <span className="text-xs text-white/75">
              {formatDate(post.date)} • {post.readTime || 'Quick note'}
            </span>
          </div>
        )}
      </div>

      {/* Interaction Bar */}
      <div className="flex items-center justify-between pt-3 pb-2">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onToggleAppreciate(post.id)}
            aria-label={isAppreciated ? 'Remove appreciation' : 'Appreciate post'}
            className="inline-flex items-center gap-1.5 hover:opacity-75 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent rounded"
          >
            <Heart
              className={`w-6 h-6 transition-transform active:scale-125 ${
                isAppreciated
                  ? 'fill-ig-like text-ig-like'
                  : 'text-neutral-900 dark:text-neutral-100'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Copy insight summary"
            className="inline-flex items-center gap-1 text-neutral-900 dark:text-neutral-100 hover:opacity-75 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent rounded"
          >
            {copied ? (
              <Check className="w-5 h-5 text-emerald-500" />
            ) : (
              <Share2 className="w-5 h-5" />
            )}
            {copied && <span className="text-xs text-emerald-500 font-medium">Copied</span>}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onToggleBookmark(post.id)}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
          className="hover:opacity-75 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent rounded"
        >
          <Bookmark
            className={`w-6 h-6 ${
              isBookmarked
                ? 'fill-neutral-900 dark:fill-white text-neutral-900 dark:text-white'
                : 'text-neutral-900 dark:text-neutral-100'
            }`}
          />
        </button>
      </div>

      {/* Caption & Expandable Reflection */}
      <div className="space-y-1.5 text-sm">
        <p className="leading-relaxed">
          <span className="font-semibold mr-1.5">
            {profile?.handle || 'shubham.pingale'}
          </span>
          {post.caption}
        </p>

        {post.body && (
          <div className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
            <p className={expanded ? '' : 'line-clamp-2'}>{post.body}</p>
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="text-xs font-medium text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 mt-1"
            >
              {expanded ? 'Show less' : 'more'}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
