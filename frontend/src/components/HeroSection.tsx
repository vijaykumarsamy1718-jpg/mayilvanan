import React from 'react';
import { motion } from 'framer-motion';
import {
  ChevronDown,
  Code2,
  Layers,
  MessageCircle,
  Play,
  RefreshCw,
  ShoppingCart,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { UI_COPY, type Language } from '../data/bilingualCopy';

interface HeroSectionProps {
  lang: Language;
  onStartProject: () => void;
  onExploreWork: () => void;
  onQuickService: (serviceTitle: string) => void;
}

const PANEL_THEMES = [
  {
    icon: Code2,
    iconColor: 'text-[#60A5FA]',
    iconBg: 'bg-[#3B82F6]/12 border-[#60A5FA]/30',
    hoverBorder: 'hover:border-[#60A5FA]/60',
  },
  {
    icon: ShoppingCart,
    iconColor: 'text-[#FB923C]',
    iconBg: 'bg-[#F97316]/12 border-[#FB923C]/30',
    hoverBorder: 'hover:border-[#FB923C]/60',
  },
  {
    icon: Layers,
    iconColor: 'text-[#A855F7]',
    iconBg: 'bg-[#8B5CF6]/12 border-[#A855F7]/30',
    hoverBorder: 'hover:border-[#A855F7]/60',
  },
  {
    icon: RefreshCw,
    iconColor: 'text-[#38BDF8]',
    iconBg: 'bg-[#38BDF8]/12 border-[#38BDF8]/30',
    hoverBorder: 'hover:border-[#38BDF8]/60',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onStartProject,
  onExploreWork,
  onQuickService,
}) => {
  return (
    <section
      id="top"
      data-scene="0"
      className="relative min-h-[100svh] pt-20 pb-10 md:pt-28 md:pb-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Focused left editorial dark backdrop so text stays 100% legible over smoke/stars without dimming center-right portrait */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(96deg, rgba(6,7,16,0.95) 0%, rgba(6,7,16,0.88) 28%, rgba(6,7,16,0.48) 44%, rgba(6,7,16,0) 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-6 items-center">
          {/* Left Column: High-Contrast Editorial Typography */}
          <div className="lg:col-span-4 heading-clarity bg-[#060710]/72 backdrop-blur-[3px] border border-white/[0.06] rounded-2xl p-3.5 sm:p-4 lg:bg-transparent lg:backdrop-blur-none lg:border-0 lg:rounded-none lg:p-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-4"
            >
              <span
                className="w-8 h-[2px] bg-[#FB923C] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                {UI_COPY.hero.kicker[lang]}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-[-0.025em] leading-[1.08] mb-2.5 sm:mb-4"
              style={{ fontSize: 'clamp(1.6rem, 3.05vw, 2.75rem)' }}
            >
              <span className="block w-fit text-title-cyan">{UI_COPY.hero.line1[lang]}</span>
              <span className="block w-fit text-cosmic-gradient py-0.5">
                {UI_COPY.hero.line2[lang]}
              </span>
              <span className="block w-fit text-title-sunset">{UI_COPY.hero.line3[lang]}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-wide text-[#E2E8F0] mb-2 sm:mb-3.5"
            >
              {UI_COPY.hero.subline[lang]}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed max-w-sm mb-4 sm:mb-6"
            >
              {UI_COPY.hero.description[lang]}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, delay: 0.11, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                onClick={onExploreWork}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white btn-cosmic-primary rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
              </MagneticButton>

              <MagneticButton
                onClick={onStartProject}
                strength={0.14}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#F4F6FB] bg-[#080A14]/95 hover:bg-[#12162A] border border-white/20 hover:border-[#60A5FA]/60 rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#FB923C]" aria-hidden="true" />
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Expanded Center Window (Cols 5-9): Open Viewport Framing the 3D Portrait, Neon Halo & Planet */}
          <div className="hidden lg:block lg:col-span-5 min-h-[420px]" aria-hidden="true" />

          {/* Right Column: High-Contrast Obsidian Quick-Panels (2x2 compact grid on mobile, stacked on desktop) */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-3 lg:gap-3.5">
            {UI_COPY.floatingPanels.map((panel, index) => {
              const theme = PANEL_THEMES[index % PANEL_THEMES.length];
              const Icon = theme.icon;
              const subtitleList = [
                'Full-stack sites & landing pages',
                'Fast mobile online storefronts',
                'Content, campaigns & reach',
                'Brand identity & UI/UX systems',
              ];
              return (
                <motion.button
                  key={panel.serviceMatch}
                  type="button"
                  onClick={() => onQuickService(panel.serviceMatch)}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.26,
                    delay: 0.08 + index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ x: -6, scale: 1.02 }}
                  className={`glass-panel-3d relative overflow-hidden group w-full px-2.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl flex items-center gap-2.5 sm:gap-3.5 text-left transition-all duration-200 cursor-pointer ${theme.hoverBorder}`}
                >
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${theme.iconBg}`}
                  >
                    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${theme.iconColor}`} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-display text-xs sm:text-sm font-semibold text-[#F8FAFC] group-hover:text-white truncate">
                      {panel.title[lang]}
                    </span>
                    <span className="block text-[10px] sm:text-[11px] text-[#9BA3B8] truncate">
                      {subtitleList[index % subtitleList.length]}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Capability Strip + Scroll Exploration Prompt */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full pt-4 sm:pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-1.5 sm:gap-x-6 sm:gap-y-3 py-2.5 sm:py-4 border-t border-white/[0.1] heading-clarity mb-3 sm:mb-5">
          {[
            { num: '01', label: 'Interactive 3D Storytelling' },
            { num: '02', label: 'Responsive Mobile-First UI' },
            { num: '03', label: 'SEO & WCAG AA Standards' },
            { num: '04', label: 'Direct 1-on-1 Execution' },
          ].map((item) => (
            <div key={item.num} className="flex items-baseline gap-2.5 text-xs sm:text-[13px]">
              <span className="font-mono tabular-nums text-[#FB923C] font-medium">
                {item.num}.
              </span>
              <span className="text-[#CBD5E1] font-medium truncate">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center text-center px-4 heading-clarity">
          <a
            href="#services"
            className="group inline-flex flex-col items-center gap-2 text-xs text-[#E2E8F0] hover:text-white transition-colors"
          >
            <span
              className="w-5 h-8 rounded-full border border-white/35 flex items-start justify-center p-1.5 group-hover:border-[#FB923C]/80 transition-colors"
              aria-hidden="true"
            >
              <span className="w-1 h-2 rounded-full bg-[#FB923C] animate-bounce" />
            </span>
            <span className="tracking-wider uppercase text-[11px] font-medium">
              {UI_COPY.hero.scrollPrompt[lang]}
            </span>
            <ChevronDown
              className="w-4 h-4 text-[#FB923C] transition-transform duration-200 group-hover:translate-y-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
};
