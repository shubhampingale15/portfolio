import React, { useState, useEffect } from 'react';
import { BadgeCheck, Link as LinkIcon, UserPlus, X, FolderOpen, Download, Copy, Check, Mail, ExternalLink } from 'lucide-react';

export function ProfileHeader({ profile, onOpenContact, onOpenStories, onOpenHighlight, onSelectProjectsStat }) {
  const [imgError, setImgError] = useState(false);
  const [showOrgsModal, setShowOrgsModal] = useState(false);
  const [showMoreModal, setShowMoreModal] = useState(false);
  const [showLinksModal, setShowLinksModal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowOrgsModal(false);
        setShowMoreModal(false);
        setShowLinksModal(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!profile) return null;

  const experienceItems = (profile.highlights?.find((h) => h.id === 'experience')?.items || []).map(
    (item) => ({ ...item, highlightIdx: 0 })
  );
  const internshipItems = (profile.highlights?.find((h) => h.id === 'internships')?.items || []).map(
    (item) => ({ ...item, highlightIdx: 1 })
  );
  const allOrgs = [...experienceItems, ...internshipItems];

  const handleStatClick = (label) => {
    const l = label.toLowerCase();
    if (l.includes('project')) {
      if (onSelectProjectsStat) onSelectProjectsStat();
      else document.getElementById('profile-grid')?.scrollIntoView({ behavior: 'smooth' });
    } else if (l.includes('internship')) {
      if (onOpenHighlight) onOpenHighlight(1);
      else setShowOrgsModal(true);
    } else if (l.includes('podium') || l.includes('award')) {
      if (onOpenHighlight) onOpenHighlight(3);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links?.email || 'shubham.pingale.iitkgp@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore
    }
  };

  const getOrgBadge = (orgName) => {
    const lower = orgName.toLowerCase();
    if (lower.includes('truecaller')) {
      return <img src="./assets/logos/truecaller.jpg" alt="Truecaller" className="w-10 h-10 rounded-full object-cover bg-white ring-1 ring-neutral-700/40 flex-shrink-0" />;
    }
    if (lower.includes('accenture')) {
      return <div className="w-10 h-10 rounded-full bg-[#A100FF] text-white font-black text-lg flex items-center justify-center flex-shrink-0">&gt;</div>;
    }
    if (lower.includes('bernhard')) {
      return <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-600 to-blue-800 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">BSM</div>;
    }
    if (lower.includes('revfin')) {
      return <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">RF</div>;
    }
    return <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-700 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">PV</div>;
  };

  return (
    <section aria-label="Profile header" className="max-w-[660px] mx-auto pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
        {/* Avatar with Story Ring */}
        <button
          type="button"
          onClick={() => onOpenStories && onOpenStories(0)}
          aria-label="View stories"
          className="story-ring p-[3px] rounded-full w-24 h-24 sm:w-[150px] sm:h-[150px] flex-shrink-0 self-start sm:self-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent"
        >
          <div className="w-full h-full rounded-full bg-white dark:bg-[#0C1014] p-[4px]">
            {!imgError && profile.avatar ? (
              <img src={profile.avatar} alt={`${profile.name} profile photo`} onError={() => setImgError(true)} className="w-full h-full rounded-full object-cover object-top" />
            ) : (
              <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white text-3xl font-bold select-none">
                {profile.avatarFallbackInitials || 'SP'}
              </div>
            )}
          </div>
        </button>

        {/* Identity, Stats, Bio & Social Proof */}
        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight">{profile.handle}</h1>
            {profile.verified && <BadgeCheck className="w-5 h-5 text-ig-accent fill-ig-accent/15" aria-label="Verified profile" />}
            <button
              type="button"
              onClick={() => setShowMoreModal(true)}
              aria-label="Profile options"
              className="px-2 py-1 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-[#1E2227] tracking-widest text-xs transition-colors"
            >
              •••
            </button>
          </div>

          <p className="text-sm text-neutral-600 dark:text-neutral-300 font-medium">{profile.name}</p>

          {/* Interactive Stats Row */}
          <ul className="flex items-center gap-6 text-sm">
            {profile.stats?.map((stat) => (
              <li key={stat.label}>
                <button
                  type="button"
                  onClick={() => handleStatClick(stat.label)}
                  className="hover:opacity-75 transition-opacity text-left cursor-pointer"
                >
                  <span className="font-bold">{stat.value}</span>{' '}
                  <span className="text-neutral-600 dark:text-neutral-300">{stat.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="space-y-0.5 text-sm">
            <p className="font-medium">{profile.headline}</p>
            {profile.bio?.slice(0, 2).map((line, idx) => (
              <p key={idx} className="text-neutral-600 dark:text-neutral-300 leading-snug">{line}</p>
            ))}
          </div>

          <div className="flex flex-col gap-1 text-xs font-semibold pt-0.5">
            <button
              type="button"
              onClick={() => setShowLinksModal(true)}
              className="inline-flex items-center gap-1.5 text-neutral-900 dark:text-neutral-100 hover:underline w-fit text-left"
            >
              <LinkIcon className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
              linkedin.com/in/shubham-pingale-iit and 3 more
            </button>
            {profile.links?.github && (
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-neutral-700 dark:text-neutral-300 hover:underline w-fit">
                @shubhampingale15
              </a>
            )}
          </div>

          {/* Interactive Worked With Social Proof Row */}
          <button
            type="button"
            onClick={() => setShowOrgsModal(true)}
            className="group flex items-center gap-2.5 pt-1 text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors text-left focus:outline-none"
          >
            <div className="flex -space-x-2">
              <span className="w-5 h-5 rounded-full bg-[#A100FF] text-white text-[10px] font-black flex items-center justify-center ring-2 ring-white dark:ring-[#0C1014]">&gt;</span>
              <img src="./assets/logos/truecaller.jpg" alt="" className="w-5 h-5 rounded-full object-cover bg-white ring-2 ring-white dark:ring-[#0C1014]" />
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[8px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-[#0C1014]">RF</span>
            </div>
            <span>
              Experienced with <strong className="text-neutral-900 dark:text-neutral-100">Accenture</strong>,{' '}
              <strong className="text-neutral-900 dark:text-neutral-100">Truecaller</strong>{' '}
              <span className="font-semibold text-neutral-700 dark:text-neutral-200 group-hover:underline">
                + {Math.max(0, allOrgs.length - 2)} more
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Wide 2026 Instagram Action Buttons Row */}
      <div className="flex items-center gap-2 mt-6">
        <a href={profile.links?.cvUrl} download className="flex-1 h-10 inline-flex items-center justify-center rounded-[10px] bg-[#4A5DF9] hover:bg-[#3f51e0] text-white text-sm font-semibold transition-colors">
          Download CV
        </a>
        <button type="button" onClick={onOpenContact} className="flex-1 h-10 inline-flex items-center justify-center rounded-[10px] bg-neutral-200 hover:bg-neutral-300 dark:bg-[#25292E] dark:hover:bg-[#31363d] text-sm font-semibold transition-colors">
          Contact Me
        </button>
        <a href={profile.links?.linkedin} target="_blank" rel="noreferrer" aria-label="Connect on LinkedIn" className="w-10 h-10 inline-flex items-center justify-center rounded-[10px] bg-neutral-200 hover:bg-neutral-300 dark:bg-[#25292E] dark:hover:bg-[#31363d] transition-colors flex-shrink-0">
          <UserPlus className="w-4 h-4" />
        </a>
      </div>

      {/* Interactive ••• Profile Options Action Sheet */}
      {showMoreModal && (
        <div role="dialog" aria-modal="true" aria-label="Profile options" className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowMoreModal(false)}>
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#1E2227] border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden divide-y divide-neutral-200 dark:divide-neutral-800 text-sm" onClick={(e) => e.stopPropagation()}>
            {profile.links?.decksFolder && (
              <a href={profile.links.decksFolder} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 py-3.5 px-4 font-semibold text-[#4A5DF9] hover:bg-neutral-50 dark:hover:bg-[#25292E]">
                <FolderOpen className="w-4 h-4" /> Competition Decks Archive (11 PDFs)
              </a>
            )}
            <a href={profile.links?.cvUrl} download className="flex items-center justify-center gap-2 py-3.5 px-4 font-medium hover:bg-neutral-50 dark:hover:bg-[#25292E]">
              <Download className="w-4 h-4" /> Download Full CV (PDF)
            </a>
            <button type="button" onClick={handleCopyEmail} className="w-full flex items-center justify-center gap-2 py-3.5 px-4 font-medium hover:bg-neutral-50 dark:hover:bg-[#25292E]">
              {copiedEmail ? <><Check className="w-4 h-4 text-emerald-500" /> Email Copied!</> : <><Copy className="w-4 h-4" /> Copy Email Address</>}
            </button>
            <button type="button" onClick={() => { setShowMoreModal(false); onOpenContact && onOpenContact(); }} className="w-full flex items-center justify-center gap-2 py-3.5 px-4 font-medium hover:bg-neutral-50 dark:hover:bg-[#25292E]">
              <Mail className="w-4 h-4" /> Contact Me (Email &amp; Phone)
            </button>
            <button type="button" onClick={() => setShowMoreModal(false)} className="w-full py-3.5 px-4 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-[#25292E]">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Interactive Bio Links Sheet */}
      {showLinksModal && (
        <div role="dialog" aria-modal="true" aria-label="Profile links" className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowLinksModal(false)}>
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#1E2227] border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
              <div className="w-7" />
              <h2 className="text-sm font-bold">Links</h2>
              <button type="button" onClick={() => setShowLinksModal(false)} className="p-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-3 space-y-2 text-sm">
              {[
                { label: 'LinkedIn Profile', sub: 'linkedin.com/in/shubham-pingale-iit', url: profile.links?.linkedin },
                { label: 'Competition & Case Decks (11 PDFs)', sub: 'Flipkart, Meesho DICE, Accenture & more', url: profile.links?.decksFolder },
                { label: 'GitHub Repositories', sub: 'github.com/shubhampingale15', url: profile.links?.github },
                { label: 'Download CV (PDF)', sub: 'Shubham_Pingale_V0.pdf', url: profile.links?.cvUrl },
              ].filter((x) => x.url).map((lnk) => (
                <a key={lnk.label} href={lnk.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 p-3 rounded-xl bg-neutral-100 dark:bg-[#25292E] hover:opacity-90">
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{lnk.label}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{lnk.sub}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-neutral-400 flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Experience & Organizations Modal */}
      {showOrgsModal && (
        <div role="dialog" aria-modal="true" aria-label="Organizations and experience" className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowOrgsModal(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#1E2227] border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
              <div className="w-7" />
              <h2 className="text-sm font-bold">Experienced With ({allOrgs.length})</h2>
              <button type="button" onClick={() => setShowOrgsModal(false)} aria-label="Close organizations modal" className="p-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"><X className="w-5 h-5" /></button>
            </div>
            <div className="divide-y divide-neutral-200/70 dark:divide-neutral-800/80 max-h-[65vh] overflow-y-auto">
              {allOrgs.map((item, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3">
                  {getOrgBadge(item.org)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.org}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{item.role}</p>
                    {item.period && <p className="text-[11px] text-neutral-400 dark:text-neutral-500">{item.period}</p>}
                  </div>
                  {onOpenHighlight && (
                    <button type="button" onClick={() => { setShowOrgsModal(false); onOpenHighlight(item.highlightIdx); }} className="px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 dark:bg-[#2B3036] dark:hover:bg-[#363c44] text-xs font-semibold flex-shrink-0 transition-colors">
                      Details
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
