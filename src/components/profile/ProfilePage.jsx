import React, { useState } from 'react';
import { Grid3X3, FileText, Heart, Layers } from 'lucide-react';
import { ProfileHeader } from './ProfileHeader';
import { HighlightsRow } from './HighlightsRow';
import { IgReelsIcon } from '../icons/IgIcons';

export function ProfilePage({
  profile,
  projects = [],
  appreciatedIds = [],
  onOpenContact,
  onOpenStories,
  onSelectProject,
}) {
  const [subTab, setSubTab] = useState('posts');
  const [highlightTrigger, setHighlightTrigger] = useState(null);

  return (
    <div className="max-w-[935px] mx-auto">
      <ProfileHeader
        profile={profile}
        onOpenContact={onOpenContact}
        onOpenStories={onOpenStories}
        onOpenHighlight={(idx) => setHighlightTrigger(idx)}
        onSelectProjectsStat={() => {
          setSubTab('posts');
          setTimeout(() => document.getElementById('profile-grid')?.scrollIntoView({ behavior: 'smooth' }), 40);
        }}
      />
      <HighlightsRow
        highlights={profile?.highlights}
        externalIndex={highlightTrigger}
        onClearExternal={() => setHighlightTrigger(null)}
      />

      {/* 2026 Instagram Icon-Only Tab Bar */}
      <div
        role="tablist"
        aria-label="Profile sections"
        className="grid grid-cols-3 border-b border-neutral-200 dark:border-[#262B31] mt-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'posts'}
          aria-label="Projects grid"
          onClick={() => setSubTab('posts')}
          className={`flex justify-center py-3 border-b-2 -mb-[1px] transition-colors ${
            subTab === 'posts'
              ? 'border-neutral-900 dark:border-white text-neutral-900 dark:text-white'
              : 'border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
          }`}
        >
          <Grid3X3 className="w-6 h-6" />
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'reels'}
          aria-label="Video pitch reels"
          onClick={() => setSubTab('reels')}
          className={`flex justify-center py-3 border-b-2 -mb-[1px] transition-colors ${
            subTab === 'reels'
              ? 'border-neutral-900 dark:border-white text-neutral-900 dark:text-white'
              : 'border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
          }`}
        >
          <IgReelsIcon active={subTab === 'reels'} className="w-6 h-6" />
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'cv'}
          aria-label="CV Highlights"
          onClick={() => setSubTab('cv')}
          className={`flex justify-center py-3 border-b-2 -mb-[1px] transition-colors ${
            subTab === 'cv'
              ? 'border-neutral-900 dark:border-white text-neutral-900 dark:text-white'
              : 'border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
          }`}
        >
          <FileText className="w-6 h-6" />
        </button>
      </div>

      {/* Dense 4-Column Portrait (3:4) Grid */}
      {subTab === 'posts' && (
        <div id="profile-grid" className="grid grid-cols-3 md:grid-cols-4 gap-[3px] pt-[3px]">
          {projects.map((project) => {
            const isAppreciated = appreciatedIds.includes(project.id);
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject && onSelectProject(project)}
                className="group relative aspect-[3/4] overflow-hidden bg-neutral-100 dark:bg-neutral-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent"
              >
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div
                    className={`w-full h-full bg-gradient-to-br ${
                      project.accentGradient || 'from-neutral-700 to-neutral-900'
                    } p-4 flex flex-col justify-between text-white`}
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-black/25 self-start">
                      {project.category}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold leading-snug line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-[11px] opacity-80 mt-1 line-clamp-2">
                        {project.techStack?.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                  </div>
                )}

                <Layers
                  className="w-4 h-4 text-white/90 drop-shadow absolute top-2.5 right-2.5"
                  aria-hidden="true"
                />

                <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-3 text-center">
                  <span className="text-xs sm:text-sm font-semibold line-clamp-2">
                    {project.title}
                  </span>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-xs">
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        isAppreciated ? 'fill-ig-like text-ig-like' : ''
                      }`}
                    />
                    {isAppreciated ? 'Appreciated' : 'View'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {subTab === 'reels' && (
        <div className="py-10 text-center text-sm text-neutral-500">
          Drop vertical intro/demo videos into <code>public/assets/</code> to populate Reels.
        </div>
      )}

      {subTab === 'cv' && (
        <div className="pt-6 space-y-5">
          {profile?.links?.decksFolder && (
            <div className="rounded-xl border border-neutral-200 dark:border-[#262B31] p-5 bg-gradient-to-r from-[#4A5DF9]/15 to-purple-600/15 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold tracking-tight">Competition &amp; Case Study Decks (11 PDFs)</h2>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
                  Accenture Strategy Connect, Flipkart APM, Meesho DICE S2, Swiggy, Zomato &amp; more.
                </p>
              </div>
              <a
                href={profile.links.decksFolder}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-[#4A5DF9] hover:bg-[#3f51e0] text-white text-xs font-semibold transition-colors"
              >
                Open Decks Folder ↗
              </a>
            </div>
          )}
          {profile?.highlights?.map((section) => (
            <section
              key={section.id}
              className="rounded-xl border border-neutral-200 dark:border-[#262B31] p-5 space-y-4 bg-white dark:bg-[#12171D]"
            >
              <h2 className="text-base font-bold tracking-tight">{section.title}</h2>
              <div className="space-y-4">
                {section.items?.map((item, idx) => (
                  <div key={idx} className="border-l-2 border-[#4A5DF9] pl-4 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-sm">{item.role}</h3>
                      {item.period && (
                        <span className="text-xs text-neutral-500">{item.period}</span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-[#4A5DF9]">{item.org}</p>
                    {item.summary && (
                      <p className="text-sm text-neutral-600 dark:text-neutral-300">
                        {item.summary}
                      </p>
                    )}
                    {item.bullets && (
                      <ul className="list-disc pl-4 space-y-1 text-xs text-neutral-600 dark:text-neutral-300 pt-1">
                        {item.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
