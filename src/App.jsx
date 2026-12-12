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
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [activeTab, setActiveTab] = useState('profile');
  const [theme, setTheme] = useLocalStorage('portfolio-theme', 'light');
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
    <div className="min-h-screen bg-white dark:bg-black text-neutral-900 dark:text-neutral-100">
      <SidebarNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenCreate={() => setShowCreateModal(true)}
        unreadCount={unreadCount}
        theme={theme}
        onToggleTheme={toggleTheme}
        profileHandle={data.profile?.handle}
      />

      <MobileTopBar
        profileHandle={data.profile?.handle}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenMessages={() => setActiveTab('messages')}
        unreadCount={unreadCount}
      />

      <main className="md:pl-20 xl:pl-60 pb-20 md:pb-12">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {data.loading ? (
            <div className="animate-pulse space-y-6">
              <div className="h-20 bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
              <div className="h-32 bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
            </div>
          ) : (
            <>
              {(activeTab === 'profile' || activeTab === 'feed') && (
                <StoryBar
                  stories={data.stories}
                  seenStoryIds={seenStoryIds}
                  onOpenStory={(idx) => setActiveStoryIndex(idx)}
                />
              )}

              {activeTab === 'profile' && (
                <ProfilePage
                  profile={data.profile}
                  projects={data.projects}
                  appreciatedIds={appreciatedIds}
                  onOpenContact={() => setShowCreateModal(true)}
                  onSelectProject={(project) => setSelectedProject(project)}
                />
              )}

              {activeTab === 'feed' && (
                <FeedList
                  posts={data.feed}
                  profile={data.profile}
                  appreciatedIds={appreciatedIds}
                  bookmarkedIds={bookmarkedIds}
                  onToggleAppreciate={toggleAppreciate}
                  onToggleBookmark={toggleBookmark}
                />
              )}

              {activeTab === 'explore' && (
                <ExploreView
                  projects={data.projects}
                  appreciatedIds={appreciatedIds}
                  onSelectProject={(project) => setSelectedProject(project)}
                />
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
