import React, { useMemo, useState } from 'react';
import { FeedCard } from './FeedCard';

export function FeedList({
  posts = [],
  profile,
  appreciatedIds = [],
  bookmarkedIds = [],
  onToggleAppreciate,
  onToggleBookmark,
}) {
  const [selectedTopic, setSelectedTopic] = useState('All');

  const topics = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.topic).filter(Boolean)));
    return ['All', ...unique];
  }, [posts]);

  const sortedPosts = useMemo(() => {
    return [...posts]
      .filter((p) => selectedTopic === 'All' || p.topic === selectedTopic)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [posts, selectedTopic]);

  return (
    <section aria-label="Insights and learnings feed" className="max-w-[540px] mx-auto">
      {/* Topic Filter Pills */}
      {topics.length > 2 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4">
          {topics.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 transition-colors ${
                  active
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      )}

      {sortedPosts.length === 0 ? (
        <p className="text-center py-12 text-sm text-neutral-500">
          No entries yet. Add posts to public/data/feed.json.
        </p>
      ) : (
        <div className="space-y-4">
          {sortedPosts.map((post) => (
            <FeedCard
              key={post.id}
              post={post}
              profile={profile}
              isAppreciated={appreciatedIds.includes(post.id)}
              isBookmarked={bookmarkedIds.includes(post.id)}
              onToggleAppreciate={onToggleAppreciate}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      )}
    </section>
  );
}
