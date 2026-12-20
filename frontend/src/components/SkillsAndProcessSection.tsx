import React from 'react';
import {
  ADVANTAGES,
  PROCESS_STEPS,
  SKILL_GROUPS,
} from '../data/portfolioData';

const SKILL_ACCENTS = [
  { dot: 'bg-[#60A5FA]', num: 'text-[#60A5FA]', line: 'bg-[#60A5FA]/70' },
  { dot: 'bg-[#A855F7]', num: 'text-[#C084FC]', line: 'bg-[#A855F7]/70' },
  { dot: 'bg-[#FB923C]', num: 'text-[#FB923C]', line: 'bg-[#FB923C]/70' },
  { dot: 'bg-[#38BDF8]', num: 'text-[#38BDF8]', line: 'bg-[#38BDF8]/70' },
];

const PROCESS_THEMES = [
  {
    num: 'text-[#38BDF8]',
    duration: 'text-[#7DD3FC]',
    titleGradient: 'from-[#E0F2FE] via-[#38BDF8] to-[#818CF8]',
    label: 'text-[#7DD3FC]',
    dot: 'bg-[#38BDF8]',
    badgeBg: 'bg-[#38BDF8]/12 border-[#38BDF8]/40',
    accentLine: 'bg-gradient-to-b from-[#38BDF8] to-[#818CF8]',
    hoverBg: 'hover:bg-[#38BDF8]/[0.04]',
  },
  {
    num: 'text-[#C084FC]',
    duration: 'text-[#E879F9]',
    titleGradient: 'from-[#F5D0FE] via-[#C084FC] to-[#818CF8]',
    label: 'text-[#D8B4FE]',
    dot: 'bg-[#C084FC]',
    badgeBg: 'bg-[#C084FC]/12 border-[#C084FC]/40',
    accentLine: 'bg-gradient-to-b from-[#C084FC] to-[#E879F9]',
    hoverBg: 'hover:bg-[#C084FC]/[0.04]',
  },
  {
    num: 'text-[#FB923C]',
    duration: 'text-[#FDBA74]',
    titleGradient: 'from-[#FEF08A] via-[#FB923C] to-[#F472B6]',
    label: 'text-[#FCD34D]',
    dot: 'bg-[#FB923C]',
    badgeBg: 'bg-[#FB923C]/12 border-[#FB923C]/40',
    accentLine: 'bg-gradient-to-b from-[#FB923C] to-[#F472B6]',
    hoverBg: 'hover:bg-[#FB923C]/[0.04]',
  },
  {
    num: 'text-[#2DD4BF]',
    duration: 'text-[#5EEAD4]',
    titleGradient: 'from-[#CCFBF1] via-[#2DD4BF] to-[#60A5FA]',
    label: 'text-[#6EE7B7]',
    dot: 'bg-[#2DD4BF]',
    badgeBg: 'bg-[#2DD4BF]/12 border-[#2DD4BF]/40',
    accentLine: 'bg-gradient-to-b from-[#2DD4BF] to-[#60A5FA]',
    hoverBg: 'hover:bg-[#2DD4BF]/[0.04]',
  },
  {
    num: 'text-[#F472B6]',
    duration: 'text-[#F9A8D4]',
    titleGradient: 'from-[#FCE7F3] via-[#F472B6] to-[#FBBF24]',
    label: 'text-[#FDA4AF]',
    dot: 'bg-[#F472B6]',
    badgeBg: 'bg-[#F472B6]/12 border-[#F472B6]/40',
    accentLine: 'bg-gradient-to-b from-[#F472B6] to-[#FBBF24]',
    hoverBg: 'hover:bg-[#F472B6]/[0.04]',
  },
];

export const SkillsAndProcessSection: React.FC = () => {
  return (
    <>
      {/* Section 5: My Skills & Technologies */}
      <section
        id="skills"
        className="relative py-24 md:py-32 border-t border-white/[0.08]"
      >
        <div
          className="pointer-events-none absolute inset-0 scene-section-scrim"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            <div className="lg:col-span-4 js-reveal heading-clarity">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[2px] bg-[#3B82F6]" aria-hidden="true" />
                <p className="text-sm font-medium text-[#60A5FA]">
                  My Skills &amp; Technologies
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-section-colorful leading-[1.14] mb-5">
                Modern stack chosen for speed, stability, and 3D craft.
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Every tool in my workflow is selected for production longevity—avoiding
                fragile plugins so your site stays fast and easy to evolve years after
                launch.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SKILL_GROUPS.map((group, idx) => {
                const accent = SKILL_ACCENTS[idx % SKILL_ACCENTS.length];
                return (
                  <div
                    key={group.number}
                    className="glass-panel-3d relative overflow-hidden p-6 sm:p-7 rounded-2xl transition-colors duration-200 js-reveal"
                  >
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${accent.line}`}
                      aria-hidden="true"
                    />
                    <div className="flex items-baseline gap-3 mb-2">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${accent.num}`}
                      >
                        {group.number}.
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                        {group.discipline}
                      </h3>
                    </div>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed mb-5">
                      {group.description}
                    </p>
                    <dl className="space-y-3">
                      {group.technologies.map((tech) => (
                        <div
                          key={tech.name}
                          className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-2.5 border-b border-white/[0.08] last:border-none"
                        >
                          <dt className="flex items-center gap-2 text-sm font-medium text-[#F1F5F9]">
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${accent.dot}`}
                              aria-hidden="true"
                            />
                            <span>{tech.name}</span>
                          </dt>
                          <dd className="text-xs text-[#9BA3B8] sm:text-right">
                            {tech.role}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Development Process */}
      <section
        id="process"
        className="relative py-24 md:py-32 border-t border-white/[0.08]"
      >
        <div
          className="pointer-events-none absolute inset-0 scene-section-scrim"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14 js-reveal heading-clarity">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-[2px] bg-[#A855F7]" aria-hidden="true" />
              <p className="text-sm font-medium text-[#C084FC]">
                Development Process
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-section-colorful leading-[1.12] mb-4">
              A clear, predictable path from first call to launch day.
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Structured milestones and live staging previews keep every stage
              transparent so you are never guessing about progress.
            </p>
          </div>

          <ol className="glass-panel-3d relative overflow-hidden rounded-3xl px-6 sm:px-10 divide-y divide-white/[0.09]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#38BDF8] via-[#C084FC] to-[#FB923C]"
            />
            {PROCESS_STEPS.map((step, idx) => {
              const theme = PROCESS_THEMES[idx % PROCESS_THEMES.length];
              return (
                <li
                  key={step.number}
                  className={`relative py-8 sm:py-9 -mx-6 sm:-mx-10 pl-7 sm:pl-11 pr-6 sm:pr-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start transition-colors duration-200 js-reveal ${theme.hoverBg}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full ${theme.accentLine}`}
                  />
                  <div className="lg:col-span-2 flex items-center gap-3">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border font-mono text-xs font-bold tabular-nums shrink-0 ${theme.badgeBg} ${theme.num}`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`text-xs font-semibold tabular-nums ${theme.duration}`}
                    >
                      {step.duration}
                    </span>
                  </div>

                  <div className="lg:col-span-3">
                    <h3
                      className={`font-display text-xl font-bold w-fit bg-gradient-to-r ${theme.titleGradient} bg-clip-text text-transparent`}
                    >
                      {step.phase}
                    </h3>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-sm sm:text-[15px] text-[#DCE4F5] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="lg:col-span-3">
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.12em] mb-2.5 ${theme.label}`}
                    >
                      Key Deliverables
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#EEF2FF]">
                      {step.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${theme.dot}`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Section 7: Why Choose Me */}
      <section
        id="why-me"
        className="relative py-24 md:py-32 border-t border-white/[0.08]"
      >
        <div
          className="pointer-events-none absolute inset-0 scene-section-scrim"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14 js-reveal heading-clarity">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-[2px] bg-[#F97316]" aria-hidden="true" />
              <p className="text-sm font-medium text-[#FB923C]">
                Why Choose Me
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-section-colorful leading-[1.12] mb-4">
              Agency-level craft with independent focus and accountability.
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Practical standards that protect your timeline, your budget, and the
              long-term performance of your website.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADVANTAGES.map((item) => (
              <div
                key={item.number}
                className="glass-panel-3d p-7 rounded-2xl flex flex-col justify-between js-reveal"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs tabular-nums text-[#FB923C]">
                      {item.number}.
                    </span>
                    <span className="text-xs text-[#9BA3B8]">
                      {item.standard}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F4F6FB] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B4BDD3] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
