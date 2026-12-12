import React, { useState } from 'react';
import {
  IgCameraLogo,
  IgHomeIcon,
  IgReelsIcon,
  IgMessengerIcon,
  IgSearchIcon,
  IgHeartIcon,
  IgPlusIcon,
  IgMenuIcon,
  IgAppsIcon,
} from '../icons/IgIcons';

export function SidebarNav({
  activeTab,
  onSelectTab,
  onOpenCreate,
  unreadCount,
  theme,
  onToggleTheme,
  profile,
}) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);

  const navItems = [
    { id: 'feed', label: 'Home', renderIcon: (a) => <IgHomeIcon active={a} /> },
    { id: 'reels', label: 'Reels', renderIcon: (a) => <IgReelsIcon active={a} /> },
    {
      id: 'messages',
      label: 'Messages',
      badge: unreadCount,
      renderIcon: (a) => <IgMessengerIcon active={a} />,
    },
    { id: 'explore', label: 'Search', renderIcon: (a) => <IgSearchIcon active={a} /> },
    {
      id: 'notifications',
      label: 'Notifications',
      dot: true,
      renderIcon: (a) => <IgHeartIcon active={a} />,
    },
    {
      id: 'create',
      label: 'Create',
      action: onOpenCreate,
      renderIcon: () => <IgPlusIcon />,
    },
    {
      id: 'profile',
      label: 'Profile',
      renderIcon: (a) => (
        profile?.avatar ? (
          <img
            src={profile.avatar}
            alt={profile?.name || 'Profile'}
            className={`w-6 h-6 rounded-full object-cover object-top ${
              a ? 'ring-2 ring-neutral-900 dark:ring-white' : ''
            }`}
          />
        ) : (
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white ${
              a ? 'ring-2 ring-neutral-900 dark:ring-white' : ''
            }`}
          >
            {profile?.avatarFallbackInitials || 'SP'}
          </span>
        )
      ),
    },
  ];

  return (
    <aside
      aria-label="Primary navigation"
      className="hidden md:flex md:flex-col md:justify-between fixed inset-y-0 left-0 z-30 w-[72px] xl:w-[244px] bg-white dark:bg-[#0C1014] px-3 py-5 transition-all"
    >
      <div>
        <button
          type="button"
          onClick={() => onSelectTab('feed')}
          aria-label="Portfolio Home"
          className="mb-7 flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors"
        >
          <IgCameraLogo className="w-6 h-6 flex-shrink-0" />
          <span className="hidden xl:inline text-lg font-semibold tracking-tight">
            {profile?.handle || 'portfolio'}
          </span>
        </button>

        <nav className="space-y-1.5">
          {navItems.map(({ id, label, badge, dot, action, renderIcon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => (action ? action() : onSelectTab(id))}
                aria-current={isActive ? 'page' : undefined}
                title={label}
                className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-colors hover:bg-neutral-100 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent ${
                  isActive ? 'font-bold' : 'font-normal'
                }`}
              >
                <span className="relative flex-shrink-0 flex items-center justify-center w-6 h-6">
                  {renderIcon(isActive)}
                  {badge > 0 && (
                    <span className="absolute -bottom-1 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF3040] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                      {badge > 9 ? '9+' : badge}
                    </span>
                  )}
                  {dot && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#FF3040]" />
                  )}
                </span>
                <span className="hidden xl:inline text-[15px]">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom: More & Also from Shubham */}
      <div className="relative space-y-1">
        {moreOpen && (
          <div className="absolute bottom-24 left-0 w-56 rounded-2xl bg-white dark:bg-[#262626] shadow-2xl border border-neutral-200 dark:border-white/10 p-2 text-sm z-40">
            <button
              type="button"
              onClick={() => {
                onToggleTheme();
                setMoreOpen(false);
              }}
              className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-white/10"
            >
              Switch appearance ({theme === 'dark' ? 'Light' : 'Dark'})
            </button>
            <a
              href={profile?.links?.cvUrl}
              download
              className="block px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-white/10"
            >
              Download CV (PDF)
            </a>
          </div>
        )}

        {appsOpen && (
          <div className="absolute bottom-12 left-0 w-56 rounded-2xl bg-white dark:bg-[#262626] shadow-2xl border border-neutral-200 dark:border-white/10 p-2 text-sm z-40">
            <a
              href={profile?.links?.linkedin}
              target="_blank"
              rel="noreferrer"
              className="block px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-white/10"
            >
              LinkedIn Profile
            </a>
            <a
              href={`mailto:${profile?.links?.email}`}
              className="block px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-white/10"
            >
              Email Shubham
            </a>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setMoreOpen((v) => !v);
            setAppsOpen(false);
          }}
          className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-colors hover:bg-neutral-100 dark:hover:bg-white/10 ${
            moreOpen ? 'bg-neutral-100 dark:bg-white/10 font-semibold' : ''
          }`}
        >
          <IgMenuIcon className="w-6 h-6 flex-shrink-0" />
          <span className="hidden xl:inline text-[15px]">More</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setAppsOpen((v) => !v);
            setMoreOpen(false);
          }}
          className="w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-colors hover:bg-neutral-100 dark:hover:bg-white/10"
        >
          <IgAppsIcon className="w-6 h-6 flex-shrink-0" />
          <span className="hidden xl:inline text-[15px]">Also from Shubham</span>
        </button>
      </div>
    </aside>
  );
}
