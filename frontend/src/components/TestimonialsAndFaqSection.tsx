import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';

const CLIENT_STORIES = [
  {
    number: '01',
    client: 'PVB TEMPLE',
    experience: 'Temple Website Experience',
    quote:
      "Having our own website has made a wonderful difference to our temple's reach. With both Tamil and English options, we can connect with devotees across Tamil Nadu and people from other countries. The creative design and attractive presentation have helped us showcase our temple beautifully and attract more visitors. The overall experience exceeded our expectations. We are truly happy with the result!",
    outcome: 'Wider Reach · Better Visibility · More Visitor Engagement',
    accent: 'text-[#60A5FA]',
  },
  {
    number: '02',
    client: 'WORKCLERK',
    experience: 'Kids E-Commerce Experience',
    quote:
      "Our website has given our kids' shopping brand a professional online presence. Customers can easily explore our products, browse categories, and shop conveniently. It has opened up new opportunities to reach parents beyond our local market and showcase our collections to a wider audience. The design is creative, attractive, and exactly the kind of shopping experience we wanted.",
    outcome: 'Online Brand Presence · Easier Shopping · Wider Customer Reach',
    accent: 'text-[#FB923C]',
  },
  {
    number: '03',
    client: "THE WORLD'S LAST DROP",
    experience: 'Water Reminder App Experience',
    quote:
      "Using The World's Last Drop has made a positive difference in my daily routine. I used to forget to drink enough water, but the timely reminders help me stay consistent throughout the day. Tracking my water intake has become much easier, and I feel better about maintaining my hydration habits. It has been a simple yet valuable addition to my everyday life.",
    outcome: 'Better Hydration Habits · Daily Consistency · Improved Well-being',
    accent: 'text-[#38BDF8]',
  },
];

interface TestimonialsAndFaqSectionProps {
  onStartProject: () => void;
}

export const TestimonialsAndFaqSection: React.FC<
  TestimonialsAndFaqSectionProps
> = ({ onStartProject }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Section 8: Client Stories */}
      <section
        id="testimonials"
        className="relative py-24 md:py-32 border-t border-white/[0.08]"
      >
        <div
          className="pointer-events-none absolute inset-0 scene-section-scrim"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 js-reveal heading-clarity">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[2px] bg-[#A855F7]" aria-hidden="true" />
                <p className="text-sm font-medium uppercase tracking-wider text-[#C084FC]">
                  Client Stories
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-section-colorful leading-[1.14] mb-4">
                Real Projects. Meaningful Digital Experiences.
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Discover how thoughtfully designed digital solutions help businesses
                connect with people, improve their online presence, and create better
                experiences.
              </p>
            </div>

            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FB923C] hover:text-[#FDBA74] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end cursor-pointer"
            >
              <span>Request a Live Code Walkthrough</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_STORIES.map((story, idx) => {
              const barGradient =
                idx === 0
                  ? 'from-[#60A5FA] via-[#818CF8] to-transparent'
                  : idx === 1
                    ? 'from-[#FB923C] via-[#F472B6] to-transparent'
                    : 'from-[#38BDF8] via-[#22D3EE] to-transparent';
              const hoverBorder =
                idx === 0
                  ? 'hover:border-[#60A5FA]/50 hover:shadow-[0_18px_48px_-16px_rgba(96,165,250,0.35)]'
                  : idx === 1
                    ? 'hover:border-[#FB923C]/50 hover:shadow-[0_18px_48px_-16px_rgba(251,146,60,0.35)]'
                    : 'hover:border-[#38BDF8]/50 hover:shadow-[0_18px_48px_-16px_rgba(56,189,248,0.35)]';
              return (
                <article
                  key={story.number}
                  className={`relative overflow-hidden glass-panel-3d p-7 rounded-2xl border border-white/[0.14] ${hoverBorder} transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between js-reveal`}
                >
                  <span
                    className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${barGradient}`}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] font-mono text-[11px] font-bold tracking-wider ${story.accent}`}
                      >
                        {story.number} — {story.client}
                      </span>
                      <span
                        className={`font-serif text-3xl leading-none opacity-40 ${story.accent}`}
                        aria-hidden="true"
                      >
                        &ldquo;
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#F4F6FB] mb-3">
                      {story.experience}
                    </h3>
                    <p className="text-sm text-[#D6DEEC] leading-relaxed">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-white/[0.08]">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9BA3B8] mb-2">
                      Outcome
                    </p>
                    <p className={`text-xs font-medium leading-relaxed ${story.accent}`}>
                      {story.outcome}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-12 text-center font-display text-lg sm:text-2xl font-semibold tracking-tight text-cosmic-gradient">
            Designed for Impact. Built for People.
          </p>
        </div>
      </section>

      {/* Section 9: FAQ */}
      <section
        id="faq"
        className="relative py-24 md:py-32 border-t border-white/[0.08]"
      >
        <div
          className="pointer-events-none absolute inset-0 scene-section-scrim"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 js-reveal heading-clarity">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[2px] bg-[#3B82F6]" aria-hidden="true" />
                <p className="text-sm font-medium text-[#60A5FA]">FAQ</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-section-colorful leading-[1.14] mb-4">
                Common questions before starting a project.
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Have a specific technical requirement or tight launch date? Send a quick
                message below and I will give you an honest assessment.
              </p>
            </div>

            <div className="lg:col-span-8 glass-panel-3d rounded-3xl px-6 sm:px-8 divide-y divide-white/[0.08]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="py-1">
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleFaq(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                      >
                        <span className="font-display text-base sm:text-lg font-medium text-[#F4F6FB] group-hover:text-white transition-colors">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#9BA3B8] group-hover:text-[#FB923C] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#FB923C]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-sm sm:text-[15px] text-[#B4BDD3] leading-relaxed">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
