import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_IMAGE, CONTACT_CONFIG } from '../data/portfolioData';
import { UI_COPY, type Language } from '../data/bilingualCopy';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  lang: Language;
  onStartProject: () => void;
}

const PRINCIPLES = [
  {
    index: '01',
    title: 'Design that sells clarity, not decoration',
    detail:
      'Every layout starts with buyer psychology—making what you do, who it helps, and how to take action unmistakable within seconds.',
  },
  {
    index: '02',
    title: 'Engineering precision under the hood',
    detail:
      'Clean TypeScript, lightweight Three.js worlds, semantic HTML, and fast asset pipelines ensure your website feels instantaneous on real phones.',
  },
  {
    index: '03',
    title: 'Direct senior collaboration from day one',
    detail:
      'No bloated agency layers or handoffs. You speak directly with the engineer architecting, designing, and shipping your production site.',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  lang,
  onStartProject,
}) => {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 border-t border-white/[0.08]"
    >
      <div
        className="pointer-events-none absolute inset-0 scene-section-scrim"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="glass-panel-3d rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0B0E1D] h-full min-h-[360px] lg:min-h-[500px] js-parallax-media">
                <ResilientImage
                  src={ABOUT_IMAGE.src}
                  alt={ABOUT_IMAGE.alt}
                  fallbackTitle="Mayilvanan.V Development Studio"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060710]/90 via-[#060710]/45 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E2E8F0]">
                  <span>{CONTACT_CONFIG.brandName}</span>
                  <span className="text-[#CBD5E1]">{CONTACT_CONFIG.location}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between js-reveal">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-[2px] bg-[#A855F7]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#C084FC]">
                    {UI_COPY.about.kicker[lang]}
                  </p>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-section-colorful leading-[1.14] mb-5">
                  {UI_COPY.about.heading[lang]}
                </h2>

                <div className="space-y-4 text-base text-[#B4BDD3] leading-relaxed max-w-2xl">
                  <p>
                    Through {CONTACT_CONFIG.brandName}, I build high-trust digital
                    flagships for founders and ambitious companies. Too many businesses
                    get stuck choosing between forgettable templates and heavy sites that
                    fail to convert mobile visitors.
                  </p>
                  <p>
                    My craft combines cinematic Three.js spatial storytelling, GSAP
                    scroll choreography, and clean React/TypeScript architecture so your
                    website commands attention and drives measurable client inquiries.
                  </p>
                </div>
              </div>

              <div className="mt-9 pt-7 border-t border-white/[0.09] space-y-5">
                {PRINCIPLES.map((item) => (
                  <div
                    key={item.index}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <span className="sm:col-span-1 font-mono text-xs tabular-nums text-[#FB923C]">
                      {item.index}.
                    </span>
                    <div className="sm:col-span-11">
                      <h3 className="font-display text-base sm:text-lg font-semibold text-[#F4F6FB] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#B4BDD3] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.09] flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#9BA3B8]">
                  Ready to build a memorable web presence?
                </p>
                <button
                  type="button"
                  onClick={onStartProject}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FB923C] hover:text-[#FDBA74] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{UI_COPY.about.cta[lang]}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
