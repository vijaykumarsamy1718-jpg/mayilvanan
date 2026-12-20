import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Eye,
  Link2,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { SAMPLE_PROJECTS, type ProjectSample } from '../data/portfolioData';
import { ProjectLivePreview } from './ProjectLivePreviews';
import { ResilientImage } from './ResilientImage';

interface ProjectOutputPageProps {
  activeProject: ProjectSample;
  projects?: ProjectSample[];
  onSelectProject: (project: ProjectSample) => void;
  onClose: () => void;
  onBuildSimilar: (serviceTitle: string, projectName: string) => void;
}

type ViewportSize = 'desktop' | 'tablet' | 'mobile';
type OutputTab = 'live' | 'brief';

export const ProjectOutputPage: React.FC<ProjectOutputPageProps> = ({
  activeProject,
  projects = SAMPLE_PROJECTS,
  onSelectProject,
  onClose,
  onBuildSimilar,
}) => {
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [activeTab, setActiveTab] = useState<OutputTab>('live');
  const [liveMode, setLiveMode] = useState<'embed' | 'showcase'>('showcase');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setLiveMode('showcase');
  }, [activeProject.id]);

  const projectList = projects.length > 0 ? projects : SAMPLE_PROJECTS;
  const currentIdx = Math.max(
    0,
    projectList.findIndex((p) => p.id === activeProject.id)
  );
  const prevProject =
    projectList[(currentIdx - 1 + projectList.length) % projectList.length];
  const nextProject = projectList[(currentIdx + 1) % projectList.length];

  const handleCopyOutputLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#output/${activeProject.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const viewportWidthClass =
    viewport === 'mobile'
      ? 'max-w-[390px]'
      : viewport === 'tablet'
        ? 'max-w-[768px]'
        : 'max-w-full';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 bg-[#05060E] text-[#F4F6FB] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="output-page-title"
    >
      {/* Top Output Workspace Bar */}
      <header className="border-b border-white/10 bg-[#070914] px-4 sm:px-8 py-3.5 shrink-0">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/14 bg-white/[0.04] hover:bg-white/[0.09] text-xs sm:text-sm font-medium text-[#E2E8F0] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </button>

            <div className="min-w-0 hidden sm:block">
              <h1
                id="output-page-title"
                className="font-display text-base sm:text-lg font-semibold text-white truncate"
              >
                {activeProject.title} — Project Output
              </h1>
              <p className="text-xs text-[#94A3B8] truncate">
                {activeProject.sampleLabel} · {activeProject.category} ·{' '}
                {activeProject.year}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Live Output vs Case Brief Switcher */}
            <div
              role="tablist"
              aria-label="Output view mode"
              className="flex items-center gap-1 p-1 rounded-lg bg-[#0D1021] border border-white/12"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'live'}
                onClick={() => setActiveTab('live')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'live'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Live Output</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'brief'}
                onClick={() => setActiveTab('brief')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'brief'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Specs &amp; Brief</span>
              </button>
            </div>

            {/* Viewport Resize Controls (Shown in Live Output tab) */}
            {activeTab === 'live' && (
              <div
                aria-label="Preview viewport size"
                className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-[#0D1021] border border-white/12"
              >
                {(
                  [
                    { id: 'desktop', icon: Monitor, label: 'Desktop preview' },
                    { id: 'tablet', icon: Tablet, label: 'Tablet preview' },
                    { id: 'mobile', icon: Smartphone, label: 'Mobile preview' },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const isActive = viewport === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setViewport(item.id)}
                      aria-label={item.label}
                      title={item.label}
                      className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white/15 text-white'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={handleCopyOutputLink}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/14 bg-white/[0.04] hover:bg-white/[0.09] text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                onBuildSimilar(activeProject.serviceMatch, activeProject.title)
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white btn-cosmic-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Build Similar</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Project Output Switcher Strip */}
      <div className="border-b border-white/[0.08] bg-[#080B17] px-4 sm:px-8 py-2.5 shrink-0">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs text-[#94A3B8] whitespace-nowrap mr-1">
            Project Outputs:
          </span>
          {projectList.map((proj, index) => {
            const isSelected = proj.id === activeProject.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectProject(proj)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white'
                    : 'bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:text-white'
                }`}
              >
                0{index + 1}. {proj.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Scrollable Output Canvas */}
      <div data-lenis-prevent className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'live' ? (
            <div
              className={`mx-auto w-full ${viewportWidthClass} transition-all duration-300 rounded-2xl border border-white/15 bg-[#0A0D18] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)] overflow-hidden`}
            >
              {/* Simulated / Live Browser Output Chrome */}
              <div className="px-4 py-2.5 border-b border-white/[0.09] bg-[#0C1020] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                </div>

                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#060811] border border-[#34D399]/35 hover:border-[#34D399]/70 text-[11px] font-mono text-[#6EE7B7] truncate max-w-md transition-colors"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{activeProject.liveUrl}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="px-3 py-1 rounded bg-[#060811] border border-white/[0.08] text-[11px] font-mono text-[#94A3B8] truncate max-w-md">
                    preview://{activeProject.id}.concept · {viewport} output
                  </div>
                )}

                {activeProject.liveUrl ? (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5 p-0.5 rounded bg-[#060811] border border-white/10 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setLiveMode('showcase')}
                        className={`px-2 py-1 rounded cursor-pointer transition-colors ${
                          liveMode === 'showcase'
                            ? 'bg-[#34D399]/20 text-[#6EE7B7] font-medium'
                            : 'text-[#94A3B8] hover:text-white'
                        }`}
                      >
                        Showcase
                      </button>
                      <button
                        type="button"
                        onClick={() => setLiveMode('embed')}
                        className={`px-2 py-1 rounded cursor-pointer transition-colors ${
                          liveMode === 'embed'
                            ? 'bg-white/15 text-white font-medium'
                            : 'text-[#94A3B8] hover:text-white'
                        }`}
                      >
                        Live Embed
                      </button>
                    </div>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#34D399] hover:bg-[#10B981] text-[#052E16] text-[11px] font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Open Site</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <span className="text-[11px] font-medium text-[#FB923C] whitespace-nowrap hidden sm:inline">
                    Interactive Output
                  </span>
                )}
              </div>

              {/* Rendered Live Site Iframe OR Interactive Project Output */}
              {activeProject.liveUrl && liveMode === 'embed' ? (
                <div className="relative bg-[#05070E]">
                  <iframe
                    src={activeProject.liveUrl}
                    title={`${activeProject.title} live website preview`}
                    className="w-full h-[68vh] min-h-[480px] border-0 bg-white"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="px-4 py-2.5 bg-[#0A0E1B] border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
                    <span>
                      Some live websites restrict in-frame display for security. Switch to{' '}
                      <button
                        type="button"
                        onClick={() => setLiveMode('showcase')}
                        className="text-[#7DD3FC] hover:underline cursor-pointer"
                      >
                        Showcase
                      </button>{' '}
                      or open the live site directly.
                    </span>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#6EE7B7] hover:text-white font-medium whitespace-nowrap"
                    >
                      <span>Open {activeProject.liveUrl}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <ProjectLivePreview
                  project={activeProject}
                  isCompactViewport={viewport !== 'desktop'}
                  onBuildSimilar={() =>
                    onBuildSimilar(activeProject.serviceMatch, activeProject.title)
                  }
                />
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-5">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/12 bg-[#090C18]">
                  <ResilientImage
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    fallbackTitle={activeProject.title}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {activeProject.isLive && activeProject.liveUrl ? (
                    <>
                      Live production website built for {activeProject.title}. Visit{' '}
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#6EE7B7] hover:underline"
                      >
                        {activeProject.liveUrl}
                      </a>{' '}
                      to explore the deployed site directly.
                    </>
                  ) : (
                    <>
                      Transparency note: {activeProject.sampleLabel} created to
                      demonstrate engineering, responsive layout, and interactive UI
                      execution standards.
                    </>
                  )}
                </p>
              </div>

              <div className="lg:col-span-6 glass-panel-3d rounded-2xl p-6 sm:p-8 space-y-6">
                <div>
                  <p
                    className={`text-xs font-medium mb-1.5 ${
                      activeProject.isLive ? 'text-[#34D399]' : 'text-[#FB923C]'
                    }`}
                  >
                    {activeProject.sampleLabel} · {activeProject.category}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                    {activeProject.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {activeProject.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/[0.08] space-y-4">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white mb-1.5">
                      {activeProject.isLive ? 'Project Objective' : 'Concept Objective'}
                    </h3>
                    <p className="text-sm text-[#B4BDD3] leading-relaxed">
                      {activeProject.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white mb-1.5">
                      Engineering Approach
                    </h3>
                    <p className="text-sm text-[#B4BDD3] leading-relaxed">
                      {activeProject.architecture}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white mb-2.5">
                      Included Deliverables
                    </h3>
                    <ul className="space-y-2">
                      {activeProject.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-[#E2E8F0]"
                        >
                          <Check
                            className="w-4 h-4 text-[#FB923C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white mb-2.5">
                      Technology Stack
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {activeProject.stack.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Previous / Next Output Navigation Bar */}
          <div className="mt-8 pt-6 border-t border-white/[0.09] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 text-xs sm:text-sm text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
              <div className="text-left">
                <span className="block text-[11px] text-[#94A3B8]">Previous Output</span>
                <span className="font-medium text-white">{prevProject.title}</span>
              </div>
            </button>

            <span className="text-xs text-[#64748B] hidden sm:inline">
              Press Esc to return to portfolio
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 text-xs sm:text-sm text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
            >
              <div className="text-right">
                <span className="block text-[11px] text-[#94A3B8]">Next Output</span>
                <span className="font-medium text-white">{nextProject.title}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#FB923C]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
