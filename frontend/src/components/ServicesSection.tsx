import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';
import { UI_COPY, type Language } from '../data/bilingualCopy';

interface ServicesSectionProps {
  lang: Language;
  services?: ServiceItem[];
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_THEMES = [
  {
    number: 'text-[#38BDF8]',
    badge: 'text-[#7DD3FC]',
    titleGradient: 'from-[#E0F2FE] via-[#38BDF8] to-[#818CF8]',
    dash: 'text-[#38BDF8]',
    outcome: 'text-[#93C5FD]',
    cta: 'text-[#38BDF8] group-hover:text-[#A5B4FC]',
    topBar: 'from-transparent via-[#38BDF8]/80 to-transparent',
    hoverBorder: 'hover:border-[#38BDF8]/45',
  },
  {
    number: 'text-[#FB923C]',
    badge: 'text-[#FDBA74]',
    titleGradient: 'from-[#FEF08A] via-[#FB923C] to-[#F472B6]',
    dash: 'text-[#FB923C]',
    outcome: 'text-[#FCD34D]',
    cta: 'text-[#FB923C] group-hover:text-[#F472B6]',
    topBar: 'from-transparent via-[#FB923C]/80 to-transparent',
    hoverBorder: 'hover:border-[#FB923C]/45',
  },
  {
    number: 'text-[#C084FC]',
    badge: 'text-[#E879F9]',
    titleGradient: 'from-[#F5D0FE] via-[#C084FC] to-[#38BDF8]',
    dash: 'text-[#C084FC]',
    outcome: 'text-[#D8B4FE]',
    cta: 'text-[#C084FC] group-hover:text-[#7DD3FC]',
    topBar: 'from-transparent via-[#C084FC]/80 to-transparent',
    hoverBorder: 'hover:border-[#C084FC]/45',
  },
  {
    number: 'text-[#2DD4BF]',
    badge: 'text-[#5EEAD4]',
    titleGradient: 'from-[#CCFBF1] via-[#2DD4BF] to-[#60A5FA]',
    dash: 'text-[#2DD4BF]',
    outcome: 'text-[#6EE7B7]',
    cta: 'text-[#2DD4BF] group-hover:text-[#60A5FA]',
    topBar: 'from-transparent via-[#2DD4BF]/80 to-transparent',
    hoverBorder: 'hover:border-[#2DD4BF]/45',
  },
  {
    number: 'text-[#F472B6]',
    badge: 'text-[#F9A8D4]',
    titleGradient: 'from-[#FCE7F3] via-[#F472B6] to-[#FBBF24]',
    dash: 'text-[#F472B6]',
    outcome: 'text-[#FDA4AF]',
    cta: 'text-[#F472B6] group-hover:text-[#FDE047]',
    topBar: 'from-transparent via-[#F472B6]/80 to-transparent',
    hoverBorder: 'hover:border-[#F472B6]/45',
  },
  {
    number: 'text-[#A3E635]',
    badge: 'text-[#BEF264]',
    titleGradient: 'from-[#ECFCCB] via-[#34D399] to-[#60A5FA]',
    dash: 'text-[#34D399]',
    outcome: 'text-[#A7F3D0]',
    cta: 'text-[#34D399] group-hover:text-[#7DD3FC]',
    topBar: 'from-transparent via-[#34D399]/80 to-transparent',
    hoverBorder: 'hover:border-[#34D399]/45',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  services = SERVICES,
  onSelectService,
}) => {
  return (
    <section
      id="services"
      data-scene="1"
      className="relative py-28 md:py-36"
    >
      {/* Precision luminous horizon divider between Scene 01 and Scene 02 */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A855F7]/45 to-transparent"
        aria-hidden="true"
      />

      {/* Stage-preserving scrim: keeps upper 3D floating service panels clear while giving lower cards calm dark backing */}
      <div
        className="pointer-events-none absolute inset-0 scene-stage-scrim"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Camera Showcase Header pushed below the upper 3D stage so floating 3D service panels remain unobstructed */}
        <div className="max-w-3xl mt-[42vh] md:mt-[52vh] mb-14 md:mb-16 js-reveal heading-clarity">
          <div className="flex items-center gap-3 mb-3.5">
            <span
              className="w-8 h-[2px] bg-[#FB923C]"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FB923C]">
              {UI_COPY.services.kicker[lang]}
            </p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.025em] text-section-colorful leading-[1.1] mb-5">
            {UI_COPY.services.heading[lang]}
          </h2>
          <p className="text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
            {UI_COPY.services.subtitle[lang]}
          </p>
        </div>

        {/* Asymmetric Editorial Service Grid (6 Required Services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {services.map((service, index) => {
            const theme = SERVICE_THEMES[index % SERVICE_THEMES.length];
            const colSpanClass =
              index === 0 || index === 1
                ? 'lg:col-span-6'
                : index === 2
                  ? 'lg:col-span-5'
                  : index === 3
                    ? 'lg:col-span-7'
                    : index === 4
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5';

            return (
              <motion.article
                key={service.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={`${colSpanClass} glass-panel-3d group relative overflow-hidden flex flex-col justify-between p-7 sm:p-8 rounded-2xl transition-colors duration-200 js-reveal ${theme.hoverBorder}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${theme.topBar}`}
                />
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span
                      className={`font-mono text-xs font-bold tracking-wider tabular-nums ${theme.number}`}
                    >
                      {service.number}.
                    </span>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${theme.badge}`}
                    >
                      {service.featured ? 'Core Engagement' : 'Specialized Build'}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-xl sm:text-2xl font-bold tracking-tight mb-3 w-fit bg-gradient-to-r ${theme.titleGradient} bg-clip-text text-transparent`}
                  >
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#DCE4F5] leading-relaxed mb-6">
                    {service.summary}
                  </p>

                  <ul className="space-y-2.5 mb-7 pt-5 border-t border-white/[0.08]">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-[#EEF2FF]"
                      >
                        <span
                          className={`${theme.dash} select-none font-mono text-xs font-bold`}
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <span className={`text-xs font-medium max-w-xs ${theme.outcome}`}>
                    {service.outcome}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${theme.cta} transition-colors whitespace-nowrap shrink-0 cursor-pointer`}
                  >
                    <span>{UI_COPY.services.discussCta[lang]}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* How It Works — 4-Step Process */}
        <div className="mt-14 pt-12 border-t border-white/[0.08]">
          <div className="mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FB923C] mb-2">
              How It Works
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F6FB]">
              Simple 4-step process from idea to launch
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: '01',
                title: 'Free Discovery',
                desc: 'A quick WhatsApp chat or call to clarify your goals, pages, and timeline—no obligation.',
                color: 'text-[#60A5FA]',
              },
              {
                step: '02',
                title: 'Scope & Design',
                desc: 'Clear roadmap, fixed pricing, and visual direction approved before development begins.',
                color: 'text-[#A855F7]',
              },
              {
                step: '03',
                title: 'Build & Previews',
                desc: 'Fast, mobile-first coding with live preview links so you can review progress early.',
                color: 'text-[#38BDF8]',
              },
              {
                step: '04',
                title: 'Launch & Support',
                desc: 'Smooth deployment, SEO setup, speed checks, and post-launch care included.',
                color: 'text-[#FB923C]',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="glass-panel-3d rounded-xl p-5 border border-white/[0.08] flex flex-col gap-2"
              >
                <span className={`font-mono text-xs font-bold tracking-wider ${item.color}`}>
                  STEP {item.step}
                </span>
                <h4 className="font-display text-base font-semibold text-[#F4F6FB]">
                  {item.title}
                </h4>
                <p className="text-sm text-[#B4BDD3] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Case Study Metrics, Client Brands & Free Consultation Offer */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 glass-panel-3d rounded-xl p-6 border border-white/[0.08]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              Case Study Results
            </p>
            <div className="grid grid-cols-3 gap-4 mb-5">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F6FB]">2.4×</p>
                <p className="text-xs text-[#B4BDD3] mt-1">Avg. lead conversion lift</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F6FB]">&lt;1.2s</p>
                <p className="text-xs text-[#B4BDD3] mt-1">Mobile load time target</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F6FB]">38%</p>
                <p className="text-xs text-[#B4BDD3] mt-1">Higher mobile inquiry rate</p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/[0.08]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9BA3B8] mb-2.5">
                Featured Brands &amp; Builds
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-display font-semibold text-[#CBD5E1]/90">
                <span>VoraEclat</span>
                <span>Vortex SaaS</span>
                <span>Studio Aura</span>
                <span>Velvet Brew</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel-3d rounded-xl p-6 border border-[#FB923C]/30 flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FB923C] mb-2">
                Free Offer
              </p>
              <h4 className="font-display text-xl font-bold text-[#F4F6FB] mb-2">
                Free Website Audit &amp; Consultation
              </h4>
              <p className="text-sm text-[#B4BDD3] leading-relaxed">
                Get a quick, no-obligation review of your current site&apos;s speed, mobile UX, and conversion gaps—plus a clear action plan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectService('Free Website Audit & Consultation')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#F97316] to-[#3B82F6] hover:opacity-95 rounded-lg transition-opacity cursor-pointer"
            >
              <span>Book Free Consultation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
