import React, { useState } from 'react';
import {
  BadgeCheck,
  ArrowLeft,
  Film,
  Play,
  Send,
  Info,
} from 'lucide-react';

export function MessagesView({
  threads = [],
  readThreadIds = [],
  onMarkThreadRead,
  profileHandle,
}) {
  const [selectedId, setSelectedId] = useState(threads[0]?.id || null);
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const [localReplies, setLocalReplies] = useState({});
  const [draft, setDraft] = useState('');
  const [playingReelKey, setPlayingReelKey] = useState(null);

  const activeThread = threads.find((t) => t.id === selectedId) || threads[0];

  const handleSelectThread = (thread) => {
    setSelectedId(thread.id);
    setMobileShowThread(true);
    if (onMarkThreadRead) onMarkThreadRead(thread.id);
  };

  const handleSendMock = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeThread) return;
    setLocalReplies((prev) => ({
      ...prev,
      [activeThread.id]: [
        ...(prev[activeThread.id] || []),
        { from: 'me', type: 'text', text, timestamp: 'Just now' },
      ],
    }));
    setDraft('');
  };

  const activeMessages = activeThread
    ? [...(activeThread.messages || []), ...(localReplies[activeThread.id] || [])]
    : [];

  return (
    <section
      aria-label="Direct messages"
      className="rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-white dark:bg-black min-h-[560px] flex"
    >
      {/* Left: Inbox Thread List */}
      <aside
        className={`w-full md:w-80 border-r border-neutral-200 dark:border-neutral-800 flex-col ${
          mobileShowThread ? 'hidden md:flex' : 'flex'
        }`}
      >
        <div className="px-5 py-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
          <h1 className="font-bold text-base">{profileHandle || 'Messages'}</h1>
          <span className="text-xs font-medium text-neutral-500">Primary</span>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-neutral-100 dark:divide-neutral-900">
          {threads.map((thread) => {
            const isSelected = activeThread?.id === thread.id;
            const isUnread = thread.unread && !readThreadIds.includes(thread.id);
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => handleSelectThread(thread)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900 ${
                  isSelected ? 'bg-neutral-100 dark:bg-neutral-900' : ''
                }`}
              >
                {thread.avatar ? (
                  <img
                    src={thread.avatar}
                    alt={`${thread.sender} logo`}
                    className="w-12 h-12 rounded-full flex-shrink-0 object-cover bg-white border border-neutral-200 dark:border-neutral-800"
                  />
                ) : (
                  <div
                    className={`w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-sm ${
                      thread.avatarBg || 'bg-neutral-700'
                    }`}
                  >
                    {thread.avatarInitials || thread.sender[0]}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span
                      className={`text-sm truncate ${
                        isUnread ? 'font-bold' : 'font-medium'
                      }`}
                    >
                      {thread.sender}
                    </span>
                    {thread.verified && (
                      <BadgeCheck
                        className="w-3.5 h-3.5 text-ig-accent flex-shrink-0"
                        aria-label="Verified"
                      />
                    )}
                  </div>
                  <p
                    className={`text-xs truncate mt-0.5 ${
                      isUnread
                        ? 'text-neutral-900 dark:text-white font-semibold'
                        : 'text-neutral-500 dark:text-neutral-400'
                    }`}
                  >
                    {thread.preview}
                  </p>
                </div>
                {isUnread && (
                  <span
                    aria-label="Unread"
                    className="w-2.5 h-2.5 rounded-full bg-ig-accent flex-shrink-0"
                  />
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right: Active Thread View */}
      <div
        className={`flex-1 flex-col ${
          mobileShowThread ? 'flex' : 'hidden md:flex'
        }`}
      >
        {activeThread ? (
          <>
            {/* Thread Header */}
            <header className="px-4 py-3.5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileShowThread(false)}
                  aria-label="Back to inbox"
                  className="md:hidden p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                {activeThread.avatar ? (
                  <img
                    src={activeThread.avatar}
                    alt={`${activeThread.sender} logo`}
                    className="w-9 h-9 rounded-full object-cover bg-white border border-neutral-200 dark:border-neutral-800"
                  />
                ) : (
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                      activeThread.avatarBg || 'bg-neutral-700'
                    }`}
                  >
                    {activeThread.avatarInitials || activeThread.sender[0]}
                  </div>
                )}
                <div className="leading-tight">
                  <div className="flex items-center gap-1">
                    <h2 className="text-sm font-semibold">{activeThread.sender}</h2>
                    {activeThread.verified && (
                      <BadgeCheck className="w-3.5 h-3.5 text-ig-accent" />
                    )}
                  </div>
                  <p className="text-xs text-neutral-500">@{activeThread.handle}</p>
                </div>
              </div>
              <span
                title="Playful portfolio Easter egg — mock inbox"
                className="inline-flex items-center gap-1 text-[11px] text-neutral-400"
              >
                <Info className="w-3.5 h-3.5" />
                Parody DM
              </span>
            </header>

            {/* Chat Bubbles */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
              {activeMessages.map((msg, idx) => {
                const isMe = msg.from === 'me';
                const reelKey = `${activeThread.id}-${idx}`;
                const isPlaying = playingReelKey === reelKey;

                return (
                  <div
                    key={idx}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    {msg.type === 'reel' && msg.reelCard ? (
                      <div className="max-w-[260px] rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white shadow-md">
                        <div className="p-4 aspect-[4/5] flex flex-col justify-between">
                          <div className="flex items-center justify-between text-xs">
                            <span className="inline-flex items-center gap-1 font-semibold bg-black/30 px-2 py-0.5 rounded-full">
                              <Film className="w-3 h-3" /> Reel
                            </span>
                            <span className="bg-black/30 px-2 py-0.5 rounded-full">
                              {msg.reelCard.duration}
                            </span>
                          </div>

                          <div className="text-center space-y-2 my-auto">
                            <button
                              type="button"
                              onClick={() =>
                                setPlayingReelKey(isPlaying ? null : reelKey)
                              }
                              aria-label="Preview reel pitch"
                              className="mx-auto w-12 h-12 rounded-full bg-white/25 hover:bg-white/35 backdrop-blur flex items-center justify-center transition-transform active:scale-95"
                            >
                              <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                            </button>
                            <p className="text-sm font-bold leading-snug">
                              {msg.reelCard.title}
                            </p>
                            {isPlaying && (
                              <p className="text-xs bg-black/40 rounded-lg p-2">
                                ▶ Playing pitch: &ldquo;{msg.reelCard.caption}&rdquo;
                              </p>
                            )}
                          </div>

                          <p className="text-[11px] text-white/85 line-clamp-2">
                            {msg.reelCard.caption}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          isMe
                            ? 'bg-ig-accent text-white rounded-br-sm'
                            : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                    )}
                    <span className="text-[10px] text-neutral-400 mt-1 px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Mock Input Bar */}
            <form
              onSubmit={handleSendMock}
              className="p-3 border-t border-neutral-200 dark:border-neutral-800"
            >
              <div className="flex items-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-700 px-4 py-2">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={`Message ${activeThread.sender} (local mock)...`}
                  aria-label={`Message ${activeThread.sender}`}
                  className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-neutral-400"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label="Send mock message"
                  className="text-ig-accent font-semibold text-sm disabled:opacity-40 inline-flex items-center gap-1"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-sm text-neutral-500">
            Select a conversation to view messages.
          </div>
        )}
      </div>
    </section>
  );
}
