'use client';

import React, { useState, useEffect, useRef } from 'react';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function AnimatedNumber({ value = 0, isVisible = true }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const num = Number(value) || 0;
    if (num === 0) {
      setCurrent(0);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let frame;

    const animate = (time) => {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.floor(ease * num));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        setCurrent(num);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value, isVisible]);

  return <span>{current.toLocaleString()}</span>;
}

export default function GithubTelemetry({ initialData = null, initialConfig = null, isVisible = true }) {
  const [telemetry, setTelemetry] = useState(initialData);
  const [config, setConfig] = useState(initialConfig);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);
  const graphScrollRef = useRef(null);

  // Auto-scroll contribution graph to the very end (latest weeks) on mobile initial view
  useEffect(() => {
    const scrollToRecent = () => {
      if (graphScrollRef.current && typeof window !== 'undefined' && window.innerWidth < 768) {
        const el = graphScrollRef.current;
        el.scrollLeft = el.scrollWidth;
      }
    };

    scrollToRecent();
    const t1 = setTimeout(scrollToRecent, 150);
    const t2 = setTimeout(scrollToRecent, 500);

    window.addEventListener('resize', scrollToRecent);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', scrollToRecent);
    };
  }, [telemetry, loading, isVisible]);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/github', { cache: 'no-store' });
        const json = await res.json();
        if (json.isEnabled === false) {
          setConfig({ isEnabled: false });
          return;
        }
        if (json.data) {
          setTelemetry(json.data);
          setConfig(json.config);
        }
      } catch (err) {
        console.error('Failed to load GitHub telemetry:', err);
        if (!initialData) setError('Unable to fetch live telemetry');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [initialData]);

  if (config?.isEnabled === false) {
    return null;
  }

  if (loading) {
    return (
      <div className="bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-8 my-8 animate-pulse">
        <div className="h-6 bg-[#111111]/10 rounded w-48 mb-6"></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-[#111111]/5 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !telemetry) {
    return null;
  }

  const {
    profile,
    languages = [],
    organizations = [],
    contributions,
    achievements = [],
    highlights = [],
  } = telemetry;

  // Subcomponent filters based on CMS configuration
  const visibleLanguages = languages.filter(
    (l) => !(config?.hiddenLanguages || []).includes(l.name)
  );
  const visibleOrganizations = organizations.filter(
    (o) =>
      !(config?.hiddenOrganizations || []).includes(o.login) &&
      !(config?.hiddenOrganizations || []).includes(o.name)
  );
  const visibleAchievements = achievements.filter(
    (a) => !(config?.hiddenAchievements || []).includes(a.title)
  );
  const visibleHighlights = highlights.filter(
    (h) => !(config?.hiddenHighlights || []).includes(h.title)
  );

  return (
    <div className="relative space-y-8">
      {/* Metric Cards Grid with Staggered Entrance & Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {/* Repositories */}
        <div
          style={{ transitionDelay: '50ms' }}
          className={`reveal-init ${isVisible ? 'is-visible' : ''} group relative bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-5 sm:p-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 card-sheen overflow-hidden`}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/0 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-on-surface-variant font-bold">
              Repositories
            </span>
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
              <span className="material-symbols-outlined text-lg">folder_open</span>
            </div>
          </div>
          <div className="font-headline text-2xl sm:text-3xl font-bold text-on-surface">
            <AnimatedNumber value={profile?.publicRepos ?? 0} isVisible={isVisible} />
          </div>
          <span className="text-[11px] text-on-surface-variant font-mono mt-1 block">Public codebases</span>
        </div>

        {/* Total Stars */}
        <div
          style={{ transitionDelay: '100ms' }}
          className={`reveal-init ${isVisible ? 'is-visible' : ''} group relative bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-5 sm:p-6 hover:border-secondary/40 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 card-sheen overflow-hidden`}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-secondary/0 via-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-on-surface-variant font-bold">
              Total Stars
            </span>
            <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
              <span className="material-symbols-outlined text-lg">star</span>
            </div>
          </div>
          <div className="font-headline text-2xl sm:text-3xl font-bold text-on-surface">
            <AnimatedNumber value={profile?.totalStars ?? 0} isVisible={isVisible} />
          </div>
          <span className="text-[11px] text-on-surface-variant font-mono mt-1 block">Stargazers earned</span>
        </div>

        {/* Forks */}
        <div
          style={{ transitionDelay: '150ms' }}
          className={`reveal-init ${isVisible ? 'is-visible' : ''} group relative bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-5 sm:p-6 hover:border-tertiary/40 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 card-sheen overflow-hidden`}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-tertiary/0 via-tertiary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-on-surface-variant font-bold">
              Forks
            </span>
            <div className="w-8 h-8 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
              <span className="material-symbols-outlined text-lg">call_split</span>
            </div>
          </div>
          <div className="font-headline text-2xl sm:text-3xl font-bold text-on-surface">
            <AnimatedNumber value={profile?.totalForks ?? 0} isVisible={isVisible} />
          </div>
          <span className="text-[11px] text-on-surface-variant font-mono mt-1 block">Repository forks</span>
        </div>

        {/* Contributions */}
        <div
          style={{ transitionDelay: '200ms' }}
          className={`reveal-init ${isVisible ? 'is-visible' : ''} group relative bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-5 sm:p-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 card-sheen overflow-hidden`}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/0 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-on-surface-variant font-bold">
              Contributions
            </span>
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
              <span className="material-symbols-outlined text-lg">deployed_code</span>
            </div>
          </div>
          <div className="font-headline text-2xl sm:text-3xl font-bold text-on-surface">
            <AnimatedNumber value={contributions?.totalContributions ?? 0} isVisible={isVisible} />
          </div>
          <span className="text-[11px] text-on-surface-variant font-mono mt-1 block">Annual commits & events</span>
        </div>
      </div>

      {/* Contribution Calendar Graph */}
      {config?.showContributions !== false && contributions?.weeks?.length > 0 && (
        <div
          style={{ transitionDelay: '250ms' }}
          className={`reveal-init ${isVisible ? 'is-visible' : ''} bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-5 sm:p-7 hover:border-primary/30 transition-all duration-300 shadow-xs`}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
              </span>
              <h3 className="font-headline text-sm sm:text-base font-bold text-on-surface uppercase tracking-wider">
                Contribution Activity Graph
              </h3>
            </div>
            <span className="text-xs font-mono text-on-surface-variant/80 bg-surface-container/60 px-2.5 py-1 rounded-md border border-[#111111]/5">
              {contributions.totalContributions} contributions in the last year
            </span>
          </div>

          {/* Matrix Container with Horizontal Scroll - Auto-scrolled to latest weeks on mobile */}
          <div ref={graphScrollRef} className="overflow-x-auto pb-2 scrollbar-thin">
            <div className="inline-block min-w-[720px] w-full">
              {/* Month labels */}
              <div className="flex pl-8 text-[10px] text-on-surface-variant font-mono mb-1.5 h-3">
                {contributions.weeks.map((week, wIdx) => {
                  const firstDay = week.contributionDays?.[0]?.date;
                  const prevFirstDay = wIdx > 0 ? contributions.weeks[wIdx - 1]?.contributionDays?.[0]?.date : null;
                  const month = firstDay ? new Date(firstDay).getMonth() : null;
                  const prevMonth = prevFirstDay ? new Date(prevFirstDay).getMonth() : null;
                  const isNewMonth = month !== null && month !== prevMonth;

                  return (
                    <div key={wIdx} className="flex-1 text-left overflow-visible whitespace-nowrap">
                      {isNewMonth && MONTH_NAMES[month]}
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-2">
                {/* Weekday labels */}
                <div className="flex flex-col justify-between text-[10px] text-on-surface-variant font-mono pr-1 py-[2px] h-[98px] select-none">
                  <span></span>
                  <span>Mon</span>
                  <span></span>
                  <span>Wed</span>
                  <span></span>
                  <span>Fri</span>
                  <span></span>
                </div>

                {/* Weeks grid */}
                <div className="flex gap-[3px] flex-1">
                  {contributions.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3px] flex-1">
                      {week.contributionDays.map((day, dIdx) => {
                        const count = day.contributionCount || 0;
                        let colorClass = 'bg-[#111111]/8';
                        if (count > 0 && count <= 2) colorClass = 'bg-[#D9541E]/40';
                        else if (count > 2 && count <= 5) colorClass = 'bg-[#D9541E]/70';
                        else if (count > 5 && count <= 8) colorClass = 'bg-[#D9541E]';
                        else if (count > 8) colorClass = 'bg-[#8F330E]';

                        return (
                          <div
                            key={dIdx}
                            title={`${day.date}: ${count} contribution${count === 1 ? '' : 's'}`}
                            className={`w-full aspect-square rounded-[2px] transition-all duration-150 hover:scale-150 hover:z-20 cursor-pointer ${colorClass}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Graph Footer Legend */}
              <div className="flex items-center justify-between text-[11px] text-on-surface-variant font-mono mt-3 pt-2 border-t border-[#111111]/8">
                <span>Annual open source commit activity</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#111111]/8"></span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#D9541E]/40"></span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#D9541E]/70"></span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#D9541E]"></span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#8F330E]"></span>
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Language Breakdown */}
      {config?.showLanguageStats !== false && visibleLanguages.length > 0 && (
        <div
          style={{ transitionDelay: '300ms' }}
          className={`reveal-init ${isVisible ? 'is-visible' : ''} bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-5 sm:p-7 hover:border-secondary/30 transition-all duration-300 shadow-xs`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-secondary">code</span>
              <h3 className="font-headline text-sm sm:text-base font-bold text-on-surface uppercase tracking-wider">
                Top Technologies &amp; Languages
              </h3>
            </div>
            <span className="text-xs font-mono text-on-surface-variant/80">Public &amp; Private Repositories</span>
          </div>

          {/* Segmented Distribution Bar with Expansion Animation */}
          <div className="w-full h-3 rounded-full overflow-hidden flex bg-surface-container mb-4 shadow-inner">
            {visibleLanguages.map((lang, idx) => {
              const colors = ['bg-[#D9541E]', 'bg-[#111111]', 'bg-[#B84112]', 'bg-[#8F330E]', 'bg-[#555550]'];
              return (
                <div
                  key={lang.name}
                  style={{
                    width: isVisible ? `${lang.percentage}%` : '0%',
                    transitionDelay: `${250 + idx * 75}ms`,
                  }}
                  className={`${colors[idx % colors.length]} transition-all duration-1000 ease-out h-full hover:brightness-110 cursor-pointer`}
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              );
            })}
          </div>

          {/* Legend Chips with Hover Micro-Interactions */}
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {visibleLanguages.map((lang, idx) => {
              const dotColors = ['bg-[#D9541E]', 'bg-[#111111]', 'bg-[#B84112]', 'bg-[#8F330E]', 'bg-[#555550]'];
              return (
                <div
                  key={lang.name}
                  className="flex items-center gap-1.5 text-xs font-mono text-on-surface bg-surface-container/60 hover:bg-surface-container px-2.5 py-1 rounded-md transition-all hover:scale-105 cursor-default border border-[#111111]/5"
                >
                  <span className={`w-2 h-2 rounded-full ${dotColors[idx % dotColors.length]}`}></span>
                  <span className="font-semibold">{lang.name}</span>
                  <span className="text-on-surface-variant/70">({lang.percentage}%)</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Highlights, Organizations & Achievements Row */}
      {(config?.showOrganizations !== false && visibleOrganizations.length > 0 ||
        config?.showAchievements !== false && visibleAchievements.length > 0 ||
        config?.showHighlights !== false && visibleHighlights.length > 0) && (
          <div className="space-y-6">
            {/* Profile Highlights Banner if available */}
            {config?.showHighlights !== false && visibleHighlights.length > 0 && (
              <div
                style={{ transitionDelay: '350ms' }}
                className={`reveal-init ${isVisible ? 'is-visible' : ''} bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-5 sm:p-7 hover:border-secondary/30 transition-all duration-300 shadow-xs`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-secondary">workspace_premium</span>
                    <h3 className="font-headline text-sm sm:text-base font-bold text-on-surface uppercase tracking-wider">
                      Profile Highlights
                    </h3>
                  </div>
                  <span className="text-[10px] text-on-surface-variant font-mono">
                    Official Recognition
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {visibleHighlights.map((hl, idx) => (
                    <div
                      key={idx}
                      className="group flex items-center gap-3 p-3.5 rounded-xl bg-surface-container/40 border border-[#111111]/8 hover:border-secondary/40 hover:-translate-y-0.5 hover:shadow-xs transition-all duration-300"
                    >
                      <div className="w-9 h-9 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-base">verified</span>
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-headline text-xs font-bold text-on-surface">
                          {hl.title}
                        </div>
                        <p className="text-[10px] text-on-surface-variant font-mono line-clamp-1 mt-0.5">
                          {hl.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Organizations and Achievements Grid */}
            <div className={`grid grid-cols-1 ${config?.showOrganizations !== false && visibleOrganizations.length > 0 && config?.showAchievements !== false && visibleAchievements.length > 0 ? 'md:grid-cols-2' : ''} gap-6`}>
              {/* Organizations */}
              {config?.showOrganizations !== false && visibleOrganizations.length > 0 && (
                <div
                  style={{ transitionDelay: '400ms' }}
                  className={`reveal-init ${isVisible ? 'is-visible' : ''} bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-5 sm:p-7 ${config?.showAchievements === false || visibleAchievements.length === 0 ? 'md:col-span-2' : ''} hover:border-primary/30 transition-all duration-300 shadow-xs`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm text-primary">domain</span>
                      <h3 className="font-headline text-sm sm:text-base font-bold text-on-surface uppercase tracking-wider">
                        Organizations
                      </h3>
                    </div>
                    <span className="text-[10px] text-on-surface-variant font-mono">
                      {visibleOrganizations.length} {visibleOrganizations.length === 1 ? 'Membership' : 'Memberships'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {visibleOrganizations.map((org) => (
                      <a
                        key={org.login}
                        href={org.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 p-3 rounded-xl bg-surface-container/40 hover:bg-surface-container border border-[#111111]/8 hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-xs transition-all duration-300"
                      >
                        {org.avatarUrl ? (
                          <img
                            src={org.avatarUrl}
                            alt={org.name}
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              const fallback = e.currentTarget.parentElement?.querySelector('.org-fallback-icon');
                              if (fallback) fallback.classList.remove('hidden');
                            }}
                            className="w-9 h-9 rounded-lg object-cover border border-[#111111]/10 shrink-0 group-hover:scale-105 transition-transform"
                          />
                        ) : null}
                        <div className={`w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary border border-[#111111]/10 shrink-0 ${org.avatarUrl ? 'hidden org-fallback-icon' : ''}`}>
                          <span className="material-symbols-outlined text-base">domain</span>
                        </div>
                        <div className="overflow-hidden flex-1">
                          <div className="font-headline text-xs font-bold text-on-surface truncate group-hover:text-primary transition-colors">
                            {org.name}
                          </div>
                          <span className="text-[10px] text-on-surface-variant font-mono block truncate">
                            {org.description || 'GitHub Member'}
                          </span>
                        </div>
                        <span className="material-symbols-outlined text-xs text-on-surface-variant/50 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                          arrow_outward
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Achievements & Badges */}
              {config?.showAchievements !== false && visibleAchievements.length > 0 && (
                <div
                  style={{ transitionDelay: '450ms' }}
                  className={`reveal-init ${isVisible ? 'is-visible' : ''} bg-surface-bright/95 border border-[#111111]/10 rounded-2xl p-5 sm:p-7 ${config?.showOrganizations === false || visibleOrganizations.length === 0 ? 'md:col-span-2' : ''} hover:border-tertiary/30 transition-all duration-300 shadow-xs`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm text-tertiary">military_tech</span>
                      <h3 className="font-headline text-sm sm:text-base font-bold text-on-surface uppercase tracking-wider">
                        Earned Achievements
                      </h3>
                    </div>
                    <span className="text-[10px] text-on-surface-variant font-mono">
                      Verified Badges
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {visibleAchievements.map((ach, idx) => (
                      <div
                        key={idx}
                        className="group flex items-center gap-3 p-3 rounded-xl bg-surface-container/40 border border-[#111111]/8 hover:border-tertiary/40 hover:-translate-y-0.5 hover:shadow-xs transition-all duration-300"
                      >
                        {ach.iconUrl ? (
                          <img
                            src={ach.iconUrl}
                            alt={ach.title}
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              const fallback = e.currentTarget.parentElement?.querySelector('.ach-fallback-icon');
                              if (fallback) fallback.classList.remove('hidden');
                            }}
                            className="w-11 h-11 object-contain shrink-0 group-hover:scale-115 group-hover:rotate-6 transition-all duration-300 drop-shadow-xs"
                          />
                        ) : null}
                        <div className={`w-11 h-11 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary border border-tertiary/20 shrink-0 ${ach.iconUrl ? 'hidden ach-fallback-icon' : ''}`}>
                          <span className="material-symbols-outlined text-xl">military_tech</span>
                        </div>
                        <div className="overflow-hidden">
                          <div className="font-headline text-xs font-bold text-on-surface flex items-center gap-1.5 flex-wrap">
                            <span>{ach.title}</span>
                            {ach.tier && (
                              <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-tertiary/10 text-tertiary border border-tertiary/20">
                                {ach.tier}
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-on-surface-variant font-mono line-clamp-1 mt-0.5">
                            {ach.description || 'GitHub Achievement'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
    </div>
  );
}
