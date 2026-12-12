import React from 'react';

export function StoryBar({ stories = [], seenStoryIds = [], onOpenStory }) {
  if (!stories.length) return null;

  return (
    <section aria-label="Current updates stories" className="mb-7">
      <div className="flex items-center gap-5 overflow-x-auto no-scrollbar py-1">
        {stories.map((story, idx) => {
          const isSeen = seenStoryIds.includes(story.id);
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => onOpenStory(idx)}
              aria-label={`Open story: ${story.label}`}
              className="group flex flex-col items-center gap-1.5 flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent rounded-xl"
            >
              <div
                className={`p-[3px] rounded-full transition-transform group-hover:scale-105 ${
                  isSeen ? 'bg-neutral-300 dark:bg-neutral-700' : 'story-ring'
                }`}
              >
                <div className="w-[74px] h-[74px] rounded-full bg-white dark:bg-[#0C1014] p-[3px]">
                  {story.avatar ? (
                    <img
                      src={story.avatar}
                      alt={story.label}
                      loading="lazy"
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-neutral-800 flex items-center justify-center text-white text-sm font-bold">
                      {story.label.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
              <span
                className={`text-xs max-w-[78px] truncate ${
                  isSeen
                    ? 'text-neutral-500 dark:text-neutral-400'
                    : 'text-neutral-900 dark:text-neutral-200'
                }`}
              >
                {story.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
