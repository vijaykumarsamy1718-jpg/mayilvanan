import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIAL_PLACEHOLDERS } from '../data/portfolioData';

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
      {/* Section 8: Testimonials (Strictly Honest, Clearly Labelled Placeholders) */}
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
                <p className="text-sm font-medium text-[#C084FC]">
                  Client Testimonials
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-section-colorful leading-[1.14] mb-4">
                Verified client stories, published only with real attribution.
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Every review slot below is intentionally marked as a placeholder. Rather
                than displaying fabricated quotes, verified testimonials from real client
                launches will be published here as engagements conclude.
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
            {TESTIMONIAL_PLACEHOLDERS.map((slot) => (
              <div
                key={slot.slotNumber}
                className="glass-panel-3d p-7 rounded-2xl !border-dashed !border-white/[0.26] flex flex-col justify-between js-reveal"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#9BA3B8] mb-5">
                    <span className="font-mono tabular-nums text-[#FB923C]">
                      Placeholder {slot.slotNumber}
                    </span>
                    <span>{slot.projectType}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#F4F6FB] mb-3">
                    {slot.placeholderHeadline}
                  </h3>
                  <p className="text-sm text-[#B4BDD3] leading-relaxed">
                    {slot.placeholderNote}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.08] text-xs text-[#8D97B0]">
                  Client name, title &amp; verified outcome · Pending publication
                </div>
              </div>
            ))}
          </div>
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
