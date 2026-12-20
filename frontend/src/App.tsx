import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { SkillsAndProcessSection } from './components/SkillsAndProcessSection';
import { TestimonialsAndFaqSection } from './components/TestimonialsAndFaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SceneChapterDock } from './components/SceneChapterDock';
import UniverseCanvas3D, { type UniverseScrollState } from './components/UniverseCanvas3D';
import {
  CONTACT_CONFIG,
  SAMPLE_PROJECTS,
  SERVICES,
  type ProjectSample,
  type ServiceItem,
} from './data/portfolioData';
import type { Language } from './data/bilingualCopy';
import { applyProjectOrHomeSeo } from './utils/seo';
import { fetchProjects, fetchServices } from './api/portfolioApi';

const ProjectOutputPage = lazy(() =>
  import('./components/ProjectOutputPage').then((m) => ({
    default: m.ProjectOutputPage,
  }))
);

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const scrollStateRef = useRef<UniverseScrollState>({
    cameraTrack: 0,
    sceneIndex: 0,
    scrollVelocity: 0,
  });

  const lang: Language = 'en';
  const [projects, setProjects] = useState<ProjectSample[]>(SAMPLE_PROJECTS);
  const [services, setServices] = useState<ServiceItem[]>(SERVICES);
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title
  );
  const [prefillNote, setPrefillNote] = useState<string>('');
  const [outputProject, setOutputProject] = useState<ProjectSample | null>(() => {
    if (typeof window === 'undefined') return null;
    const hash = window.location.hash;
    if (hash.startsWith('#output/')) {
      const id = hash.slice('#output/'.length);
      return SAMPLE_PROJECTS.find((p) => p.id === id) ?? SAMPLE_PROJECTS[0];
    }
    return null;
  });

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchProjects(), fetchServices()])
      .then(([apiProjects, apiServices]) => {
        if (cancelled) return;
        if (apiProjects.length > 0) setProjects(apiProjects);
        if (apiServices.length > 0) setServices(apiServices);
      })
      .catch(() => {
        // Keep bundled fallback data if API is unreachable during offline preview
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#output/')) {
        const id = hash.slice('#output/'.length);
        setOutputProject(
          projects.find((p) => p.id === id) ?? projects[0] ?? SAMPLE_PROJECTS[0]
        );
      } else {
        setOutputProject(null);
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [projects]);

  // Sync dynamic title, meta tags, canonical URL, absolute OpenGraph images & JSON-LD
  useEffect(() => {
    applyProjectOrHomeSeo(outputProject);
  }, [outputProject]);

  const handleOpenOutput = (project: ProjectSample) => {
    setOutputProject(project);
    window.history.replaceState(null, '', `#output/${project.id}`);
  };

  const handleCloseOutput = () => {
    setOutputProject(null);
    if (window.location.hash.startsWith('#output/')) {
      window.history.replaceState(null, '', '#projects');
    }
  };

  const scrollToSection = useCallback((id: string) => {
    const cleanId = id.replace(/^#/, '');
    if (cleanId === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, {
          duration: 0.7,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const el = document.getElementById(cleanId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        offset: -72,
        duration: 0.7,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const outputOpenRef = useRef<boolean>(Boolean(outputProject));

  // Pause background inertial scrolling while the fullscreen output page overlay is open
  useEffect(() => {
    outputOpenRef.current = Boolean(outputProject);
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (outputProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [outputProject]);

  const handleStartProject = () => {
    scrollToSection('contact');
  };

  const handleExploreWork = () => {
    scrollToSection('projects');
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setPrefillNote('');
    scrollToSection('contact');
  };

  const handleQuickHeroService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToSection('services');
  };

  const handleRequestSimilar = (serviceTitle: string, projectName: string) => {
    handleCloseOutput();
    setSelectedService(serviceTitle);
    setPrefillNote(
      `I liked the direction of the ${projectName} concept and would like to discuss a custom ${serviceTitle.toLowerCase()} build for my business.`
    );
    window.setTimeout(() => scrollToSection('contact'), 60);
  };

  // Lenis Inertial Smooth Scrolling + Section-Anchored GSAP ScrollTrigger 4-Scene Camera Choreography
  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const smooth01 = (t: number) => {
      const x = Math.max(0, Math.min(1, t));
      return x * x * (3 - 2 * x);
    };

    const getDocTop = (el: HTMLElement | null, fallback: number) => {
      if (!el) return fallback;
      return el.getBoundingClientRect().top + window.scrollY;
    };

    const updateActiveScene = (track: number) => {
      scrollStateRef.current.cameraTrack = track;
      const nextScene =
        track < 0.5 ? 0 : track < 1.5 ? 1 : track < 2.5 ? 2 : 3;
      if (scrollStateRef.current.sceneIndex !== nextScene) {
        scrollStateRef.current.sceneIndex = nextScene;
        setActiveSceneIndex(nextScene);
      }
    };

    let anchors = {
      s1End: 900,
      s2DriftEnd: 1800,
      s3Arrival: 2400,
      s3DriftEnd: 4600,
      s4Arrival: 5400,
    };

    const measureSectionAnchors = () => {
      const vh = Math.max(1, window.innerHeight);
      const servicesTop = getDocTop(document.getElementById('services'), vh);
      const projectsTop = getDocTop(
        document.getElementById('projects'),
        servicesTop + vh * 1.4
      );
      const contactTop = getDocTop(
        document.getElementById('contact'),
        projectsTop + vh * 2.6
      );

      const s1End = Math.max(1, servicesTop - vh * 0.08);
      const s2DriftEnd = Math.max(s1End + 1, projectsTop - vh * 0.72);
      const s3Arrival = Math.max(s2DriftEnd + 1, projectsTop - vh * 0.06);
      const s3DriftEnd = Math.max(s3Arrival + 1, contactTop - vh * 1.15);
      const s4Arrival = Math.max(s3DriftEnd + 1, contactTop - vh * 0.05);

      anchors = { s1End, s2DriftEnd, s3Arrival, s3DriftEnd, s4Arrival };
    };

    const syncCameraTrack = (scrollYOverride?: number, velocityOverride?: number) => {
      const y = scrollYOverride ?? window.scrollY;
      const { s1End, s2DriftEnd, s3Arrival, s3DriftEnd, s4Arrival } = anchors;

      let track = 0;
      if (y <= s1End) {
        // Scene 01 -> Scene 02 eased spline flight
        track = smooth01(y / s1End);
      } else if (y <= s2DriftEnd) {
        // Gentle live drift across Scene 02 Floating 3D Service Panels
        track = 1 + 0.16 * smooth01((y - s1End) / (s2DriftEnd - s1End));
      } else if (y <= s3Arrival) {
        // Scene 02 -> Scene 03 eased sweep into 3D Website Mockup Screens
        track =
          1.16 + 0.84 * smooth01((y - s2DriftEnd) / (s3Arrival - s2DriftEnd));
      } else if (y <= s3DriftEnd) {
        // Steady scenic glide across Scene 03 & supporting chapters toward Scene 04
        track = 2 + 0.38 * smooth01((y - s3Arrival) / (s3DriftEnd - s3Arrival));
      } else if (y <= s4Arrival) {
        // Unhurried Scene 03 -> Scene 04 Convergence Portal arrival
        track =
          2.38 + 0.62 * smooth01((y - s3DriftEnd) / (s4Arrival - s3DriftEnd));
      } else {
        // Settled crisply on Scene 04 Convergence Portal
        track = 3;
      }

      if (typeof velocityOverride === 'number') {
        scrollStateRef.current.scrollVelocity = velocityOverride * 60;
      }
      updateActiveScene(track);
    };

    // Initialize Lenis inertial smooth scrolling (skipped for prefers-reduced-motion)
    let lenis: Lenis | null = null;
    let tickLenis: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.16,
        smoothWheel: true,
        wheelMultiplier: 1.15,
        touchMultiplier: 1.65,
      });
      lenisRef.current = lenis;
      if (outputOpenRef.current) {
        lenis.stop();
      }

      lenis.on('scroll', (instance: Lenis) => {
        syncCameraTrack(instance.scroll, instance.velocity);
        ScrollTrigger.update();
      });

      tickLenis = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickLenis);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      measureSectionAnchors();
      syncCameraTrack();

      ScrollTrigger.create({
        trigger: rootEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onRefresh: () => {
          measureSectionAnchors();
          syncCameraTrack(lenis?.scroll);
        },
        onUpdate: () => {
          if (!lenis) syncCameraTrack();
        },
      });

      if (!reducedMotion) {
        // Fast, snappy batched stagger reveals for crisp card & heading entrances
        const revealEls = gsap.utils.toArray<HTMLElement>('.js-reveal');
        gsap.set(revealEls, { y: 18, opacity: 0.35, scale: 0.99 });

        ScrollTrigger.batch(revealEls, {
          start: 'top 95%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.36,
              ease: 'power3.out',
              stagger: { each: 0.035, from: 'start' },
              overwrite: true,
              clearProps: 'transform,opacity',
            });
          },
        });

        gsap.utils.toArray<HTMLElement>('.js-parallax-media').forEach((el) => {
          gsap.fromTo(
            el,
            { y: -22, scale: 1.04 },
            {
              y: 22,
              scale: 1.0,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.25,
              },
            }
          );
        });
      }
    }, rootRef);

    // Fallback native scroll listener for reduced motion or touch edge cases
    let prevScrollY = window.scrollY;
    let prevScrollTime = performance.now();
    const handleNativeScroll = () => {
      if (lenis) return;
      const now = performance.now();
      const dt = Math.max(8, now - prevScrollTime);
      const vel = (window.scrollY - prevScrollY) / (dt / 1000);
      prevScrollY = window.scrollY;
      prevScrollTime = now;
      scrollStateRef.current.scrollVelocity = vel;
      syncCameraTrack();
    };

    const handleDirectResize = () => {
      measureSectionAnchors();
      syncCameraTrack(lenis?.scroll);
      ScrollTrigger.refresh();
    };

    // Route same-page anchor links (Hero scroll prompt, Footer links, etc.) smoothly through Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor || e.defaultPrevented) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href.startsWith('#output/') || href === '#main-content') {
        return;
      }
      const sectionId = href.slice(1);
      if (sectionId === 'top' || document.getElementById(sectionId)) {
        e.preventDefault();
        scrollToSection(sectionId);
      }
    };

    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    window.addEventListener('resize', handleDirectResize, { passive: true });
    document.addEventListener('click', handleAnchorClick);

    // Keep ScrollTrigger & Lenis bounds synchronized whenever dynamic sections (filters, FAQs) change height
    let refreshTimer = 0;
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            window.clearTimeout(refreshTimer);
            refreshTimer = window.setTimeout(() => {
              lenis?.resize();
              measureSectionAnchors();
              syncCameraTrack(lenis?.scroll);
              ScrollTrigger.refresh();
            }, 120);
          })
        : null;
    resizeObserver?.observe(rootEl);

    return () => {
      window.removeEventListener('scroll', handleNativeScroll);
      window.removeEventListener('resize', handleDirectResize);
      document.removeEventListener('click', handleAnchorClick);
      window.clearTimeout(refreshTimer);
      resizeObserver?.disconnect();
      if (tickLenis) {
        gsap.ticker.remove(tickLenis);
      }
      lenis?.destroy();
      lenisRef.current = null;
      ctx.revert();
    };
  }, [scrollToSection]);

  const floatingWhatsAppHref = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${CONTACT_CONFIG.brandName}, I'm visiting your 3D portfolio and would like to discuss a website project.`
  )}`;

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#060710] text-[#F4F6FB]">
      {/* Skip to main content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#7C3AED] focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Instant Hero Portrait Backdrop for immediate LCP before WebGL initializes */}
      <img
        src="/assets/optimized/hero-portrait.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        width={1280}
        height={720}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover object-center opacity-75"
      />

      {/* Persistent 4-Scene Three.js 3D Universe Background */}
      <UniverseCanvas3D scrollStateRef={scrollStateRef} />

      <Navbar
        lang={lang}
        activeSceneIndex={activeSceneIndex}
        onStartProject={handleStartProject}
        onNavigate={scrollToSection}
      />

      {/* Foreground Narrative Layer synchronized with the 4-Scene 3D Camera Flight */}
      <main id="main-content" className="relative z-10">
        {/* Scene 01 – Introduction (Portrait Cockpit, Digital City, Planet, Glowing W Orb) */}
        <HeroSection
          lang={lang}
          onStartProject={handleStartProject}
          onExploreWork={handleExploreWork}
          onQuickService={handleQuickHeroService}
        />

        {/* Scene 02 – Services (Camera flies into Floating 3D Service Panels) */}
        <ServicesSection
          lang={lang}
          services={services}
          onSelectService={handleSelectService}
        />

        {/* Scene 03 – Projects (Camera glides along 3D Holographic Website Mockup Screens) */}
        <ProjectsSection
          lang={lang}
          projects={projects}
          onOpenOutput={handleOpenOutput}
        />

        {/* Supporting Depth Chapters between Scene 03 & Scene 04 */}
        <AboutSection lang={lang} onStartProject={handleStartProject} />

        <SkillsAndProcessSection />

        <TestimonialsAndFaqSection onStartProject={handleStartProject} />

        {/* Scene 04 – Contact (Orbital Rings, Crystal Shards & Glowing Orb Converge) */}
        <ContactSection
          lang={lang}
          services={services}
          preselectedService={selectedService}
          prefillNote={prefillNote}
        />
      </main>

      <Footer
        onSelectService={handleSelectService}
        onOpenOutputs={() => handleOpenOutput(projects[0] ?? SAMPLE_PROJECTS[0])}
      />

      {/* Collapsible 4-Scene Camera Chapter Navigation Dock */}
      <SceneChapterDock
        lang={lang}
        activeSceneIndex={activeSceneIndex}
        onJumpToScene={scrollToSection}
      />

      {/* Prominent Floating WhatsApp Button */}
      <a
        href={floatingWhatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center justify-center gap-2.5 h-12 sm:h-12 px-3.5 sm:px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-[#042412] font-semibold text-sm shadow-[0_10px_28px_-4px_rgba(37,211,102,0.55)] hover:shadow-[0_14px_34px_-4px_rgba(37,211,102,0.7)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060710]"
      >
        <span className="relative inline-flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/60 animate-ping motion-reduce:hidden"
          />
          <WhatsAppIcon className="relative w-5 h-5" />
        </span>
        <span className="hidden sm:inline tracking-tight">WhatsApp</span>
      </a>

      {/* Fullscreen Interactive Project Output Page (Lazy-Loaded) */}
      <AnimatePresence>
        {outputProject && (
          <Suspense fallback={null}>
            <ProjectOutputPage
              activeProject={outputProject}
              projects={projects}
              onSelectProject={handleOpenOutput}
              onClose={handleCloseOutput}
              onBuildSimilar={handleRequestSimilar}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}
