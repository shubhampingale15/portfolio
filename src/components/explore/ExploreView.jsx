import React, { useState, useMemo } from 'react';
import { Search, Heart, X } from 'lucide-react';

export function ExploreView({
  projects = [],
  appreciatedIds = [],
  onSelectProject,
}) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.summary,
        p.role,
        p.category,
        ...(p.techStack || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, query, selectedCategory]);

  return (
    <section aria-label="Explore projects" className="space-y-5">
      {/* Search Input */}
      <div className="relative">
        <Search
          className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects, skills, or tools (e.g. SQL, AI, Power BI)..."
          aria-label="Search projects"
          className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-sm focus:outline-none focus:ring-2 focus:ring-ig-accent"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex-shrink-0 transition-colors ${
                active
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Filtered Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-12 text-sm text-neutral-500">
          No projects match "{query}". Try another keyword or category.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
          {filteredProjects.map((project) => {
            const isAppreciated = appreciatedIds.includes(project.id);
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group relative aspect-square overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ig-accent"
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
                    <span className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                      {project.category}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold leading-snug line-clamp-2">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {project.techStack?.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-1.5 py-0.5 rounded bg-white/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-1.5">
                  <Heart
                    className={`w-4 h-4 ${
                      isAppreciated ? 'fill-ig-like text-ig-like' : ''
                    }`}
                  />
                  <span>Open Project</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
