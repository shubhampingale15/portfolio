import React from 'react';
import {
  Home,
  Compass,
  PlusSquare,
  MessageCircle,
  User,
  Sun,
  Moon,
} from 'lucide-react';

export function MobileTopBar({ profileHandle, theme, onToggleTheme, onOpenMessages, unreadCount }) {
  return (
    <header className="md:hidden sticky top-0 z-30 flex items-center justify-between h-14 px-4 border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-black/95 backdrop-blur">
      <span className="text-lg font-semibold tracking-tight">
        {profileHandle || 'portfolio'}
      </span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        <button
          type="button"
          onClick={onOpenMessages}
          aria-label="Open messages"
          className="relative p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900"
        >
          <MessageCircle className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-ig-like text-white text-[10px] font-bold flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

export function MobileBottomNav({ activeTab, onSelectTab, onOpenCreate }) {
  const items = [
    { id: 'feed', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'create', label: 'Create', icon: PlusSquare, action: onOpenCreate },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black flex items-center justify-around"
    >
      {items.map(({ id, label, icon: Icon, action }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => (action ? action() : onSelectTab(id))}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
            className="p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent rounded-lg"
          >
            <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 1.8} />
          </button>
        );
      })}
    </nav>
  );
}
