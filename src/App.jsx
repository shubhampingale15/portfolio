import React, { useEffect, useState, useCallback } from 'react';
import { SidebarNav } from './components/layout/SidebarNav';
import { MobileTopBar, MobileBottomNav } from './components/layout/MobileNav';
import { ProfilePage } from './components/profile/ProfilePage';
import { StoryBar } from './components/stories/StoryBar';
import { StoryViewerModal } from './components/stories/StoryViewerModal';
import { ProjectModal } from './components/posts/ProjectModal';
import { ExploreView } from './components/explore/ExploreView';
import { FeedList } from './components/feed/FeedList';
import { MessagesView } from './components/messages/MessagesView';
import { ContactModal } from './components/contact/ContactModal';
import { IgMessengerIcon } from './components/icons/IgIcons';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [activeTab, setActiveTab] = useState('profile');
  const [theme, setTheme] = useLocalStorage('portfolio-theme-v2', 'dark');
  const [appreciatedIds, setAppreciatedIds] = useLocalStorage('portfolio-appreciated', []);
  const [bookmarkedIds, setBookmarkedIds] = useLocalStorage('portfolio-bookmarked', []);
  const [projectComments, setProjectComments] = useLocalStorage('portfolio-comments', {});
  const [seenStoryIds, setSeenStoryIds] = useLocalStorage('portfolio-seen-stories', []);
  const [readThreadIds, setReadThreadIds] = useLocalStorage('portfolio-read-dms', []);
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const [data, setData] = useState({
    profile: null,
    stories: [],
    projects: [],
    feed: [],
    messages: [],
    loading: true,
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    Promise.all([
      fetch('./data/profile.json').then((r) => r.json()),
      fetch('./data/stories.json').then((r) => r.json()),
      fetch('./data/projects.json').then((r) => r.json()),
      fetch('./data/feed.json').then((r) => r.json()),
      fetch('./data/messages.json').then((r) => r.json()),
    ])
      .then(([profile, stories, projects, feed, messages]) => {
        setData({ profile, stories, projects, feed, messages, loading: false });
      })
      .catch(() => {
        setData((prev) => ({ ...prev, loading: false }));
      });
  }, []);

  const unreadCount = data.messages.filter(
    (m) => m.unread && !readThreadIds.includes(m.id)
  ).length;

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const toggleAppreciate = (id) => {
    setAppreciatedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleBookmark = (id) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addComment = (projectId, text) => {
    setProjectComments((prev) => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), text],
    }));
  };

  const handleMarkStorySeen = useCallback(
    (storyId) => {
      setSeenStoryIds((prev) => (prev.includes(storyId) ? prev : [...prev, storyId]));
    },
    [setSeenStoryIds]
  );

  const handleMarkThreadRead = useCallback(
    (threadId) => {
      setReadThreadIds((prev) => (prev.includes(threadId) ? prev : [...prev, threadId]));
    },
    [setReadThreadIds]
  );

  return (
    <div className="min-h-screen bg-white dark:bg-[#0C1014] text-neutral-900 dark:text-neutral-100">
      <SidebarNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenCreate={() => setShowCreateModal(true)}
        unreadCount={unreadCount}
        theme={theme}
        onToggleTheme={toggleTheme}
        profile={data.profile}
      />

      <MobileTopBar
        profileHandle={data.profile?.handle}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenMessages={() => setActiveTab('messages')}
        unreadCount={unreadCount}
      />

      <main className="md:pl-20 xl:pl-60 pb-20 md:pb-12">
        <div className="max-w-[980px] mx-auto px-4 py-6">
          {data.loading ? (
            <div className="animate-pulse space-y-6">
              <div className="h-20 bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
              <div className="h-32 bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
            </div>
          ) : (
            <>
              {activeTab === 'profile' && (
                <ProfilePage
                  profile={data.profile}
                  projects={data.projects}
                  appreciatedIds={appreciatedIds}
                  onOpenContact={() => setShowCreateModal(true)}
                  onOpenStories={() => setActiveStoryIndex(0)}
                  onSelectProject={(project) => setSelectedProject(project)}
                />
              )}

              {activeTab === 'feed' && (
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,580px)_300px] gap-10 justify-center items-start">
                  <div className="min-w-0">
                    <StoryBar
                      stories={data.stories}
                      seenStoryIds={seenStoryIds}
                      onOpenStory={(idx) => setActiveStoryIndex(idx)}
                    />
                    <FeedList
                      posts={data.feed}
                      profile={data.profile}
                      appreciatedIds={appreciatedIds}
                      bookmarkedIds={bookmarkedIds}
                      onToggleAppreciate={toggleAppreciate}
                      onToggleBookmark={toggleBookmark}
                    />
                  </div>

                  {/* Desktop Right Rail (2026 Instagram Home Layout) */}
                  <aside className="hidden lg:block sticky top-6 space-y-5 pt-2">
                    {data.profile && (
                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveTab('profile')}
                          className="flex items-center gap-3 min-w-0 text-left"
                        >
                          <img
                            src={data.profile.avatar}
                            alt={data.profile.name}
                            className="w-11 h-11 rounded-full object-cover object-top flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-bold truncate">{data.profile.handle}</p>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                              {data.profile.name}
                            </p>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('profile')}
                          className="text-xs font-semibold text-[#4A5DF9] hover:underline flex-shrink-0"
                        >
                          Profile
                        </button>
                      </div>
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-neutral-500 dark:text-neutral-400">
                          In your inbox
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveTab('messages')}
                          className="font-semibold hover:opacity-75"
                        >
                          See All
                        </button>
                      </div>
                      {data.messages.slice(0, 3).map((thread) => (
                        <button
                          key={thread.id}
                          type="button"
                          onClick={() => setActiveTab('messages')}
                          className="w-full flex items-center justify-between gap-3 text-left hover:opacity-85 transition-opacity"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {thread.avatar ? (
                              <img
                                src={thread.avatar}
                                alt={thread.company}
                                className="w-9 h-9 rounded-full object-cover bg-white flex-shrink-0"
                              />
                            ) : (
                              <span className="w-9 h-9 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                                {thread.company?.slice(0, 2)}
                              </span>
                            )}
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate">{thread.company}</p>
                              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                                {thread.sender}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-[#4A5DF9] flex-shrink-0">
                            Open
                          </span>
                        </button>
                      ))}
                    </div>

                    <p className="text-[11px] text-neutral-500 dark:text-neutral-500 leading-relaxed pt-2">
                      © 2026 Shubham Pingale · IIT Kharagpur · Built with React &amp; Tailwind · Hosted $0 on Vercel
                    </p>
                  </aside>
                </div>
              )}

              {activeTab === 'explore' && (
                <ExploreView
                  projects={data.projects}
                  appreciatedIds={appreciatedIds}
                  onSelectProject={(project) => setSelectedProject(project)}
                />
              )}

              {activeTab === 'reels' && (
                <div className="max-w-md mx-auto py-8 space-y-4">
                  <div className="rounded-2xl border border-neutral-200 dark:border-[#262B31] bg-white dark:bg-[#12171D] p-6 text-center space-y-3">
                    <h2 className="text-lg font-bold">Video Pitch Reels</h2>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      60-second intros &amp; live 3D visualiser demos live here. Tap a project on the Profile grid to browse full deck slides and teardowns.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('profile')}
                      className="px-4 py-2 rounded-lg bg-[#4A5DF9] text-white text-xs font-semibold"
                    >
                      Explore Projects Grid
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="max-w-lg mx-auto py-4 space-y-3">
                  <h2 className="text-lg font-bold mb-4">Career Milestones &amp; Activity</h2>
                  {[
                    { badge: '🏆', title: 'Accenture Strategy Connect S4', sub: 'National 2nd Runner-Up out of 9,000+ students (PPI)' },
                    { badge: '🚀', title: 'Joined Accenture Strategy & Consulting', sub: 'Management Consulting Associate — Aerospace & Defense AI' },
                    { badge: '📱', title: 'Truecaller Product Management Intern', sub: 'Raised Smart Message ID target from 400M to 560M/day' },
                    { badge: '🎓', title: 'IIT Kharagpur — B.Tech. (Hons.)', sub: 'Micro-Specialization in Entrepreneurship & Innovation' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3.5 p-4 rounded-xl border border-neutral-200 dark:border-[#262B31] bg-white dark:bg-[#12171D]"
                    >
                      <span className="text-2xl">{item.badge}</span>
                      <div>
                        <p className="text-sm font-semibold">{item.title}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'messages' && (
                <MessagesView
                  threads={data.messages}
                  readThreadIds={readThreadIds}
                  onMarkThreadRead={handleMarkThreadRead}
                  profileHandle={data.profile?.handle}
                />
              )}
            </>
          )}
        </div>
      </main>

      {/* Floating Bottom-Right 2026 Instagram Messages Pill */}
      {activeTab !== 'messages' && (
        <button
          type="button"
          onClick={() => setActiveTab('messages')}
          aria-label="Open Messages"
          className="hidden md:flex fixed right-6 bottom-6 z-40 items-center gap-3 px-4 py-2.5 rounded-full bg-white dark:bg-[#1E2329] hover:bg-neutral-50 dark:hover:bg-[#272D35] border border-neutral-200 dark:border-white/10 shadow-2xl transition-colors"
        >
          <span className="relative inline-flex items-center justify-center">
            <IgMessengerIcon className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FF3040] text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </span>
          <span className="text-sm font-semibold">Messages</span>
          <div className="flex -space-x-2 pl-1">
            <img src="./assets/logos/google.jpg" alt="" className="w-6 h-6 rounded-full object-cover bg-white ring-2 ring-white dark:ring-[#1E2329]" />
            <img src="./assets/logos/meta.png" alt="" className="w-6 h-6 rounded-full object-cover bg-white ring-2 ring-white dark:ring-[#1E2329]" />
            <img src="./assets/logos/truecaller.jpg" alt="" className="w-6 h-6 rounded-full object-cover bg-white ring-2 ring-white dark:ring-[#1E2329]" />
          </div>
        </button>
      )}

      <MobileBottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenCreate={() => setShowCreateModal(true)}
      />

      {activeStoryIndex !== null && (
        <StoryViewerModal
          stories={data.stories}
          initialStoryIndex={activeStoryIndex}
          profileHandle={data.profile?.handle}
          onClose={() => setActiveStoryIndex(null)}
          onMarkSeen={handleMarkStorySeen}
        />
      )}

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          profileHandle={data.profile?.handle}
          isAppreciated={appreciatedIds.includes(selectedProject.id)}
          isBookmarked={bookmarkedIds.includes(selectedProject.id)}
          comments={projectComments[selectedProject.id] || []}
          onToggleAppreciate={toggleAppreciate}
          onToggleBookmark={toggleBookmark}
          onAddComment={addComment}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {showCreateModal && (
        <ContactModal
          profile={data.profile}
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
}
