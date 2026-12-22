import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { CONTACT_CONFIG, SERVICES } from '../data/portfolioData';
import { WorkclerkLogo } from './WorkclerkLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
  onOpenOutputs: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectService,
  onOpenOutputs,
}) => {
  const currentYear = new Date().getFullYear();
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${CONTACT_CONFIG.brandName}, I'd like to discuss a web development project.`
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#060710]/96 border-t border-white/[0.08] pt-16 pb-20 text-sm text-[#9BA3B8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          <div className="md:col-span-4 space-y-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold uppercase tracking-[0.11em]"
            >
              <WorkclerkLogo className="w-8 h-6" />
              <span className="text-section-colorful">{CONTACT_CONFIG.brandName}</span>
            </a>
            <p className="text-sm text-[#9BA3B8] leading-relaxed max-w-sm">
              Independent creative web developer building business websites,
              e-commerce platforms, custom web applications, and interactive 3D
              digital experiences.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1] hover:text-[#FB923C] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{CONTACT_CONFIG.email}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1] hover:text-[#25D366] transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold text-[#F4F6FB] tracking-wide mb-4">
              Explore Portfolio
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#top" className="hover:text-[#F4F6FB] transition-colors">
                  01. Introduction
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F4F6FB] transition-colors">
                  02. Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#F4F6FB] transition-colors">
                  03. Featured Projects
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOutputs}
                  className="text-left text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer"
                >
                  Live Project Outputs
                </button>
              </li>
              <li>
                <a href="#about" className="hover:text-[#F4F6FB] transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F4F6FB] transition-colors">
                  04. Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold text-[#F4F6FB] tracking-wide mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left hover:text-[#F4F6FB] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex md:justify-end items-start">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#CBD5E1] hover:text-white bg-[#0E1120] hover:bg-[#171C33] border border-white/12 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7D879E]">
          <p>
            © {currentYear} {CONTACT_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/privacy.html"
              className="hover:text-[#F4F6FB] transition-colors underline decoration-white/20 underline-offset-4"
            >
              Privacy Policy
            </a>
            <a
              href="/terms.html"
              className="hover:text-[#F4F6FB] transition-colors underline decoration-white/20 underline-offset-4"
            >
              Terms &amp; Conditions
            </a>
          </div>
          <p>
            Sample project concepts are clearly marked and shown for capability
            demonstration.
          </p>
        </div>
      </div>
    </footer>
  );
};
