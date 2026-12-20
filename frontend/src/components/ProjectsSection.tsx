import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MonitorPlay } from 'lucide-react';
import {
  SAMPLE_PROJECTS,
  type ProjectCategory,
  type ProjectSample,
} from '../data/portfolioData';
import { UI_COPY, type Language } from '../data/bilingualCopy';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  lang: Language;
  projects?: ProjectSample[];
  onOpenOutput: (project: ProjectSample) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Business',
  'E-Commerce',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  projects = SAMPLE_PROJECTS,
  onOpenOutput,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      data-scene="2"
      className="relative py-28 md:py-36 border-t border-white/[0.08]"
    >
      {/* Stage-preserving scrim letting upper 3D mockup screens shine while shielding project cards below */}
      <div
        className="pointer-events-none absolute inset-0 scene-stage-scrim"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Output Page CTA & Interactive Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 js-reveal heading-clarity">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-[2px] bg-[#3B82F6]" aria-hidden="true" />
              <p className="text-sm font-medium text-[#60A5FA]">
                {UI_COPY.projects.kicker[lang]}
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-section-colorful leading-[1.12] mb-4">
              {UI_COPY.projects.heading[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              {UI_COPY.projects.disclaimer[lang]}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenOutput(filteredProjects[0] ?? projects[0] ?? SAMPLE_PROJECTS[0])}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white btn-cosmic-primary transition-all whitespace-nowrap cursor-pointer"
            >
              <MonitorPlay className="w-4 h-4" aria-hidden="true" />
              <span>Open Live Project Output Page</span>
            </button>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0B0E1D]/92 border border-white/14"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white'
                        : 'text-[#9BA3B8] hover:text-[#F4F6FB]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Standard Card Grid Showcase */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const spanClass = 'md:col-span-6';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onOpenOutput(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenOutput(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open ${project.title} live project output page`}
                  className={`${spanClass} glass-panel-3d group flex flex-col rounded-2xl overflow-hidden transition-colors duration-200 cursor-pointer text-left ${
                    project.isLive ? 'hover:border-[#34D399]/50' : ''
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08]">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={`${project.title} — ${project.sampleLabel}`}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0D1A]/85 to-transparent"
                      aria-hidden="true"
                    />
                    {project.isLive && (
                      <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#060912]/88 border border-[#34D399]/55 text-[11px] font-semibold text-[#6EE7B7]">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#34D399]"
                          aria-hidden="true"
                        />
                        <span>Live Website</span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9BA3B8] mb-3">
                        <span
                          className={`font-medium ${
                            project.isLive ? 'text-[#34D399]' : 'text-[#FB923C]'
                          }`}
                        >
                          {project.sampleLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F6FB] tracking-tight group-hover:text-white transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className={`w-5 h-5 text-[#9BA3B8] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-1 ${
                            project.isLive
                              ? 'group-hover:text-[#34D399]'
                              : 'group-hover:text-[#FB923C]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-sm text-[#B4BDD3] leading-relaxed mb-5">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-[#8D97B0]">
                      <span>{project.stack.join(' / ')}</span>
                      <div className="flex items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 font-semibold text-[#34D399] hover:text-[#6EE7B7] transition-colors whitespace-nowrap"
                          >
                            <span>Visit Site</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                        <span className="text-[#E2E8F0] font-medium group-hover:text-[#60A5FA] transition-colors whitespace-nowrap">
                          {project.isLive
                            ? 'Open Live Output'
                            : UI_COPY.projects.inspectCta[lang]}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
