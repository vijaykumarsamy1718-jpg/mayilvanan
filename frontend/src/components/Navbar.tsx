import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { UI_COPY, type Language } from '../data/bilingualCopy';
import { WorkclerkLogo } from './WorkclerkLogo';

interface NavbarProps {
  lang: Language;
  activeSceneIndex: number;
  onStartProject: () => void;
  onNavigate?: (sectionId: string) => void;
}

const BRAND_LETTERS = 'Mayilvanan.V'.split('');

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  activeSceneIndex,
  onStartProject,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: UI_COPY.nav.home[lang], href: '#top', scene: 0 },
    { label: UI_COPY.nav.services[lang], href: '#services', scene: 1 },
    { label: UI_COPY.nav.projects[lang], href: '#projects', scene: 2 },
    { label: UI_COPY.nav.about[lang], href: '#about', scene: -1 },
    { label: UI_COPY.nav.contact[lang], href: '#contact', scene: 3 },
  ];

  useEffect(() => {
    let rafId = 0;
    let lastScrolled = window.scrollY > 24;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 24;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }
      if (progressBarRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };
    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!onNavigate || !href.startsWith('#')) return;
    e.preventDefault();
    onNavigate(href.slice(1));
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#060710]/94 border-b border-white/[0.09]'
          : 'bg-[#060710]/72 border-b border-white/[0.04]'
      }`}
    >
      {/* Scroll progress bar matching Purple + Electric Blue + Orange palette */}
      <div
        ref={progressBarRef}
        className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#F97316] origin-left will-change-transform"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: 3D Animated Brand Wordmark */}
        <motion.a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          aria-label="Mayilvanan.V — Home"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          whileTap={{ scale: 0.98 }}
          style={{ perspective: 700 }}
          className="group inline-flex items-center gap-2.5 font-display text-lg md:text-xl font-bold tracking-tight whitespace-nowrap shrink-0"
        >
          <WorkclerkLogo className="w-8 h-6" />
          <motion.span
            aria-hidden="true"
            animate={{
              rotateX: [4, -4, 4],
              rotateY: [-6, 6, -6],
            }}
            transition={{
              duration: 3.0,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              transformStyle: 'preserve-3d',
            }}
            className="relative inline-flex items-baseline pb-1.5 uppercase tracking-[0.11em] text-[15px] md:text-[17px] font-extrabold"
          >
            {BRAND_LETTERS.map((char, i) => {
              const isSuffix = i >= 10; // ".V" signature accent
              return (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ opacity: 0, y: 10, rotateX: -65, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    y: [0, -3.5, 0],
                    rotateX: [0, 18, 0],
                    rotateY: [0, -24, 14, 0],
                    scale: [1, 1.08, 1],
                  }}
                  whileHover={{
                    y: -4,
                    rotateX: -14,
                    rotateY: 22,
                    scale: 1.18,
                  }}
                  transition={{
                    opacity: { duration: 0.18, delay: i * 0.018 },
                    y: {
                      duration: 0.42,
                      delay: 0.2 + i * 0.028,
                      repeat: Infinity,
                      repeatDelay: 1.4,
                      ease: 'easeInOut',
                    },
                    rotateX: {
                      duration: 0.45,
                      delay: 0.2 + i * 0.028,
                      repeat: Infinity,
                      repeatDelay: 1.37,
                      ease: 'easeInOut',
                    },
                    rotateY: {
                      duration: 0.5,
                      delay: 0.2 + i * 0.028,
                      repeat: Infinity,
                      repeatDelay: 1.32,
                      ease: 'easeInOut',
                    },
                    scale: {
                      duration: 0.42,
                      delay: 0.2 + i * 0.028,
                      repeat: Infinity,
                      repeatDelay: 1.4,
                      ease: 'easeInOut',
                    },
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative inline-block will-change-transform"
                >
                  {/* Back 3D extruded bevel thickness layer */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 select-none ${
                      isSuffix ? 'text-[#7C2D12]' : 'text-[#1E293B]'
                    }`}
                    style={{
                      transform: 'translate3d(1.3px, 2px, -3.5px)',
                      textShadow: isSuffix
                        ? '0.8px 1px 0 #9A3412, 1.6px 2px 0 #431407, 2.4px 3px 0 #090D16, 3px 5px 8px rgba(0, 0, 0, 0.9)'
                        : '0.8px 1px 0 #334155, 1.6px 2px 0 #1E293B, 2.4px 3px 0 #090D16, 3px 5px 8px rgba(0, 0, 0, 0.9)',
                    }}
                  >
                    {char}
                  </span>

                  {/* Front sculpted chrome-platinum / molten-gold gradient face */}
                  <motion.span
                    animate={{
                      backgroundPosition: [`${i * 10}% 50%`, `${i * 10 + 220}% 50%`],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{
                      transform: 'translateZ(2.5px)',
                      backgroundImage: isSuffix
                        ? 'linear-gradient(100deg, #FEF08A 0%, #FB923C 45%, #F472B6 80%, #FEF08A 100%)'
                        : 'linear-gradient(100deg, #F8FAFC 0%, #93C5FD 26%, #FFFFFF 50%, #C084FC 76%, #F8FAFC 100%)',
                      backgroundSize: '220% 100%',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                    className="relative inline-block"
                  >
                    {char}
                  </motion.span>
                </motion.span>
              );
            })}

            {/* Sleek architectural specular hairline underline */}
            <span
              className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] overflow-hidden bg-gradient-to-r from-[#93C5FD]/35 via-white/25 to-[#FB923C]/55"
              style={{ transform: 'translateZ(1px)' }}
            >
              <motion.span
                className="block h-full w-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #FFFFFF 45%, #FBBF24 75%, transparent 100%)',
                }}
                animate={{ x: ['-100%', '240%'] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  repeatDelay: 0.6,
                  ease: [0.4, 0, 0.2, 1],
                }}
              />
            </span>
          </motion.span>
        </motion.a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#A5AEC4]"
        >
          {navLinks.map((link) => {
            const isCurrent = link.scene === activeSceneIndex;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  isCurrent ? 'text-white' : 'hover:text-[#F4F6FB]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#F97316] via-[#8B5CF6] to-[#3B82F6] transition-transform duration-200 origin-left ${
                    isCurrent ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">

          <button
            type="button"
            onClick={onStartProject}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white btn-cosmic-primary rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{UI_COPY.nav.cta[lang]}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/12 text-[#F4F6FB] hover:bg-white/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#090B16] border-b border-white/[0.1] px-6 py-5"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    handleLinkClick(e, link.href);
                  }}
                  className="py-3 text-base font-medium text-[#CBD5E1] hover:text-white border-b border-white/[0.06] last:border-none"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartProject();
                }}
                className="mt-4 w-full py-3 px-5 text-sm font-semibold text-white btn-cosmic-primary rounded-lg cursor-pointer"
              >
                {UI_COPY.nav.cta[lang]}
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
