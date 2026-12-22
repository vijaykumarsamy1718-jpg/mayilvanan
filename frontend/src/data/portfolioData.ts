export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  featured?: boolean;
}

export type ProjectCategory =
  | 'All'
  | 'Business'
  | 'E-Commerce';

export interface ProjectSample {
  id: string;
  title: string;
  sampleLabel: string;
  category: Exclude<ProjectCategory, 'All'>;
  serviceMatch: string;
  year: string;
  summary: string;
  challenge: string;
  architecture: string;
  stack: string[];
  deliverables: string[];
  image: string;
  imageAlt: string;
  accentHue: 'blue' | 'violet' | 'cyan';
  featuredSpan?: boolean;
  liveUrl?: string;
  isLive?: boolean;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface SkillGroup {
  number: string;
  discipline: string;
  description: string;
  technologies: {
    name: string;
    role: string;
  }[];
}

export interface ProcessStep {
  number: string;
  phase: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
  standard: string;
}

export interface TestimonialSlot {
  slotNumber: string;
  projectType: string;
  placeholderHeadline: string;
  placeholderNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_CONCEPT_IMAGE = {
  src: '/assets/optimized/hero-portrait.webp',
  alt: 'Mayilvanan.V seated in a studded leather recliner framed by a glowing orange neon ring and electric blue smoke',
};

export const CONTACT_CONFIG = {
  brandName: 'Mayilvanan.V',
  email: 'mayilvanan.v@gmail.com',
  // Replace with your real business WhatsApp number in international format (no + or spaces)
  whatsappNumber: '918778939300',
  whatsappDisplay: '+91 87789 39300',
  availability: 'Accepting new web development projects for Q1 & Q2',
  responseTime: 'Direct reply within 1 business day',
  location: 'Erode, Tamil Nadu, India (Available worldwide)',
};

export const ABOUT_IMAGE = {
  src: '/assets/optimized/about-workspace.webp',
  alt: 'Minimalist dark architectural web development studio desk with an ultrawide display showing 3D wireframe geometry and mechanical keyboard',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development-mern',
    number: '01',
    title: 'Web Development & MERN Stack',
    summary:
      'Fast, secure, mobile-first business websites, landing pages, and full-stack platforms engineered with modern React, Node.js, Express, and MongoDB architecture.',
    outcome: 'Built to scale reliably, establish brand authority, and convert visitors.',
    deliverables: [
      'Business websites & high-converting landing pages',
      'Full-stack MERN engineering & REST APIs',
      'Mobile-first responsive architecture',
    ],
    featured: true,
  },
  {
    id: 'ecommerce-stores',
    number: '02',
    title: 'E-Commerce Stores',
    summary:
      'Seamless online retail storefronts designed around intuitive product discovery, smooth cart interactions, and secure transaction workflows.',
    outcome: 'Engineered for effortless browsing and confident mobile purchasing.',
    deliverables: [
      'Custom storefront & catalog architecture',
      'Secure checkout & payment gateway setup',
      'Order management, shipping & analytics',
    ],
    featured: true,
  },
  {
    id: 'custom-web-apps',
    number: '03',
    title: 'App Development',
    summary:
      'Scalable web and mobile applications, client portals, booking systems, and dashboards tailored strictly to your unique business logic and workflows.',
    outcome: 'Dependable software crafted to streamline operations and accelerate growth.',
    deliverables: [
      'Cross-platform mobile & React/TypeScript web apps',
      'Authentication, roles & database modeling',
      'API integrations & interactive dashboards',
    ],
  },
  {
    id: 'social-media-marketing',
    number: '04',
    title: 'Social Media Marketing',
    summary:
      'Strategic social media management, engaging content creation, and growth-focused campaigns designed to increase brand visibility and audience engagement.',
    outcome: 'Consistent storytelling that expands reach and drives qualified traffic.',
    deliverables: [
      'Monthly content strategy & creative direction',
      'Account management & posting cadence',
      'Campaign targeting & engagement reporting',
    ],
  },
  {
    id: 'branding-ui-ux',
    number: '05',
    title: 'Branding & UI/UX Identity',
    summary:
      'End-to-end brand identity creation, bespoke visual styling, and human-centered UI/UX design systems that unify aesthetics with usability.',
    outcome: 'A distinctive, cohesive brand presence across web, social, and product.',
    deliverables: [
      'Brand identity, palette & typography systems',
      'Interactive UI/UX prototypes & design kits',
      'Consistent visual guidelines for every channel',
    ],
  },
  {
    id: 'seo-growth-strategy',
    number: '06',
    title: 'SEO & Growth Strategy',
    summary:
      'Data-driven search engine optimization, technical speed audits, and conversion campaigns built to maximize organic rankings and ROI.',
    outcome: 'Measurable improvements in search visibility, speed, and inbound leads.',
    deliverables: [
      'On-page & technical SEO architecture',
      'Core Web Vitals & performance optimization',
      'Conversion funnel & analytics tracking',
    ],
  },
];

export const SAMPLE_PROJECTS: ProjectSample[] = [
  {
    id: 'pvb-temple',
    title: 'PVB Temple',
    sampleLabel: 'Live Project',
    category: 'Business',
    serviceMatch: 'Web Development & MERN Stack',
    year: '2026 Live',
    liveUrl: 'https://www.pvbtemple.com',
    isLive: true,
    summary:
      'Official website for Sri Prathiksha Varahi Bhadrakaliamman Siddhar Peedam (Oricheri, Bhavani), presenting temple heritage, darshan timings, sevas, events, and community information cleanly on every device.',
    challenge:
      'Delivering a serene, trustworthy, mobile-first digital presence where devotees can quickly find temple timings, special pujas, and announcements without clutter.',
    architecture:
      'Built as a responsive, fast-loading web platform with semantic navigation, accessible typography, mobile-friendly media galleries, and structured SEO metadata.',
    stack: ['Web Development', 'Responsive UI', 'SEO Ready', 'Fast Hosting'],
    deliverables: [
      'Official temple website & heritage overview',
      'Darshan timings & special puja info',
      'Events, gallery & community sections',
      'Mobile-first layout & SEO setup',
    ],
    image: '/assets/optimized/project-pvbtemple.webp',
    imageAlt:
      'Live website showcase for PVB Temple — Sri Prathiksha Varahi Bhadrakaliamman Siddhar Peedam displayed on a frameless studio monitor',
    accentHue: 'violet',
    featuredSpan: true,
    seo: {
      title: 'PVB Temple Website — Mayilvanan.V Live Project',
      description:
        'Explore the live PVB Temple website for Sri Prathiksha Varahi Bhadrakaliamman Siddhar Peedam featuring darshan timings, sevas, and events.',
      keywords: [
        'PVB Temple',
        'Sri Prathiksha Varahi Bhadrakaliamman Siddhar Peedam',
        'Oricheri Bhavani temple website',
        'temple website development',
        'Mayilvanan.V portfolio',
      ],
    },
  },
  {
    id: 'voraeclat',
    title: 'Voraeclat',
    sampleLabel: 'Live Project',
    category: 'E-Commerce',
    serviceMatch: 'E-Commerce Stores',
    year: '2026 Live',
    liveUrl: 'https://voraeclat.online/',
    isLive: true,
    summary:
      'Live e-commerce storefront — "Little Things, Big Dreams" — offering baby fashion, toddler wear, nursery essentials, toys, and maternity collections with a warm, modern shopping experience.',
    challenge:
      'Organizing multiple baby, toddler, toy, and maternity categories into a calm, high-converting storefront that feels trustworthy and effortless to browse on mobile.',
    architecture:
      'Structured as a modern responsive online store with clean category merchandising, streamlined product browsing, shopping bag flows, and optimized asset delivery.',
    stack: ['E-Commerce', 'Responsive UI', 'Mobile Storefront', 'SEO Ready'],
    deliverables: [
      'Full online baby & maternity storefront',
      'Category browsing & featured collections',
      'Mobile-optimized checkout journey',
      'Performance & SEO configuration',
    ],
    image: '/assets/optimized/project-voraeclat.webp',
    imageAlt:
      'Live e-commerce website showcase for Voraeclat baby fashion and maternity store displayed on a studio laptop',
    accentHue: 'blue',
    featuredSpan: true,
    seo: {
      title: 'Voraeclat E-Commerce Store — Mayilvanan.V Live Project',
      description:
        'Live e-commerce storefront built for Voraeclat featuring baby fashion, toddler wear, nursery essentials, toys, and maternity collections.',
      keywords: [
        'Voraeclat',
        'baby fashion e-commerce website',
        'maternity online store',
        'custom e-commerce development',
        'Mayilvanan.V portfolio',
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01',
    discipline: 'Frontend & Motion Architecture',
    description:
      'Type-safe interfaces engineered for crisp responsiveness, tactile interaction, and long-term maintainability.',
    technologies: [
      { name: 'React & Next.js', role: 'Component architecture & SSR/SSG' },
      { name: 'TypeScript', role: 'Strict end-to-end type safety' },
      { name: 'Tailwind CSS', role: 'Consistent design token systems' },
      { name: 'Framer Motion & GSAP', role: 'Choreographed UI & scroll motion' },
    ],
  },
  {
    number: '02',
    discipline: '3D & Interactive Web',
    description:
      'Lightweight, GPU-conscious WebGL visuals that differentiate brands without sacrificing frame rate or battery life.',
    technologies: [
      { name: 'Three.js & WebGL', role: 'Procedural 3D scenes & PBR lighting' },
      { name: 'GLSL Shaders', role: 'Custom lighting & surface materials' },
      { name: 'Canvas & SVG Craft', role: 'Crisp resolution-independent visuals' },
      { name: 'Performance Guarding', role: 'Lazy loading & viewport pausing' },
    ],
  },
  {
    number: '03',
    discipline: 'Full-Stack & E-Commerce',
    description:
      'Production-ready backend integrations, storefronts, and content workflows tailored to business operations.',
    technologies: [
      { name: 'Node.js & Express', role: 'API routes & server integrations' },
      { name: 'Headless CMS & Shopify', role: 'Editable content & commerce flows' },
      { name: 'PostgreSQL & REST APIs', role: 'Structured data & lead pipelines' },
      { name: 'Stripe & Checkout Flows', role: 'Secure payment implementation' },
    ],
  },
  {
    number: '04',
    discipline: 'Performance, SEO & Accessibility',
    description:
      'Foundational technical standards baked into every build so your site ranks, loads swiftly, and works for every visitor.',
    technologies: [
      { name: 'Core Web Vitals', role: 'Fast LCP, low CLS, lean bundles' },
      { name: 'Technical SEO & JSON-LD', role: 'Semantic markup & rich snippets' },
      { name: 'WCAG AA Accessibility', role: 'Keyboard focus & color contrast' },
      { name: 'Analytics & Conversion QA', role: 'Event tracking & cross-device audits' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'Discovery & Strategy',
    duration: 'Week 1',
    description:
      'We define your business goals, target buyers, key conversion actions, sitemap, and technical requirements before writing a line of code.',
    deliverables: ['Project scope & milestone plan', 'Sitemap & conversion blueprint'],
  },
  {
    number: '02',
    phase: 'UX & Visual Direction',
    duration: 'Week 1–2',
    description:
      'I design high-fidelity layouts, typography, color hierarchy, and interactive motion concepts so you review and approve the exact experience early.',
    deliverables: ['Interactive visual prototypes', 'Responsive desktop & mobile layouts'],
  },
  {
    number: '03',
    phase: 'Engineering & 3D Craft',
    duration: 'Week 2–4',
    description:
      'Your site is built with clean React, TypeScript, modern CSS, and lightweight 3D or motion accents—shared via live staging links throughout.',
    deliverables: ['Staging preview links', 'CMS, form & commerce integrations'],
  },
  {
    number: '04',
    phase: 'QA, Speed & SEO Audit',
    duration: 'Week 4',
    description:
      'Rigorous testing across desktop, tablet, and mobile browsers covering Core Web Vitals, accessibility contrast, form validation, and metadata.',
    deliverables: ['Performance & SEO verification', 'Cross-device QA checklist'],
  },
  {
    number: '05',
    phase: 'Launch & Handover',
    duration: 'Go-Live',
    description:
      'Smooth production deployment, domain and SSL setup, clear documentation, and post-launch support so your team can operate with confidence.',
    deliverables: ['Production deployment & DNS', 'Handover guide & support window'],
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Direct Senior Execution',
    description:
      'You work directly with the engineer designing and building your website—no account-manager telephone game, no handoff to junior templates.',
    standard: 'Single point of accountability',
  },
  {
    number: '02',
    title: 'Conversion-First Architecture',
    description:
      'Every visual flourish earns its keep. Layouts, hierarchy, and calls to action are structured around guiding qualified visitors to inquire or buy.',
    standard: 'Designed for business outcomes',
  },
  {
    number: '03',
    title: 'Performance Without Compromise',
    description:
      'Interactive 3D elements are lazy-loaded, viewport-aware, and optimized so visual distinction never slows down mobile browsing or search rankings.',
    standard: 'Clean bundles & lazy 3D loading',
  },
  {
    number: '04',
    title: 'Transparent Fixed Milestones',
    description:
      'Clear written scope, milestone-based pricing, and regular staging previews mean you always know what is shipping next and what it costs.',
    standard: 'No hidden retainers or surprises',
  },
  {
    number: '05',
    title: 'SEO & Accessibility Built In',
    description:
      'Semantic HTML, structured JSON-LD schema, OpenGraph cards, keyboard navigation, and WCAG AA legibility are standard on every project.',
    standard: 'Search & usability ready at launch',
  },
  {
    number: '06',
    title: 'Full Code Ownership',
    description:
      'Upon final delivery, you receive clean, documented source code and full ownership of your domain, repository, and assets—zero platform lock-in.',
    standard: '100% client-owned codebase',
  },
];

export const TESTIMONIAL_PLACEHOLDERS: TestimonialSlot[] = [
  {
    slotNumber: '01',
    projectType: 'Business Website Engagement',
    placeholderHeadline: 'Verified Client Review Slot — Reserved',
    placeholderNote:
      'I do not publish fabricated reviews or anonymous quotes. Verified client testimonials with full attribution and project context will be added here as client engagements conclude.',
  },
  {
    slotNumber: '02',
    projectType: 'E-Commerce Storefront Engagement',
    placeholderHeadline: 'Verified Client Review Slot — Reserved',
    placeholderNote:
      'Reserved for an upcoming direct-to-consumer or retail storefront partner. Every published quote will include client permission, role, and verifiable project deliverables.',
  },
  {
    slotNumber: '03',
    projectType: 'Custom Web Application Engagement',
    placeholderHeadline: 'Verified Client Review Slot — Reserved',
    placeholderNote:
      'Reserved for a custom web application or redesign partner. Want to evaluate my code quality directly? Request a live technical walkthrough during our discovery call.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'timeline',
    question: 'How long does it take to design and build a website?',
    answer:
      'A focused landing page typically takes 1–2 weeks. A full multi-page business website or redesign takes 3–5 weeks, while e-commerce storefronts and custom web applications usually range from 4–8 weeks depending on integrations and content readiness. You receive a clear week-by-week schedule before we start.',
  },
  {
    id: 'pricing',
    question: 'How is project pricing structured?',
    answer:
      'Projects are quoted as a transparent fixed-scope proposal after a brief discovery call, split into clear milestones (typically deposit at kickoff, midpoint staging approval, and final launch handover). That way you know the full investment upfront with zero surprise hourly billing.',
  },
  {
    id: 'mobile-seo',
    question: 'Will my website be mobile-friendly and optimized for Google SEO?',
    answer:
      'Yes. Every website is built mobile-first and tested across phones, tablets, and desktop displays. Technical SEO—including semantic heading structure, meta tags, OpenGraph social cards, structured JSON-LD data, fast image delivery, and clean URL architecture—is included as standard.',
  },
  {
    id: '3d-performance',
    question: 'Do 3D visuals and animations slow down the website?',
    answer:
      'Not when engineered properly. All 3D scenes are code-split and lazy-loaded, render lightweight procedural geometry, pause automatically when scrolled out of view, and adapt to reduced-motion preferences and device GPU capabilities so pages stay fast and responsive.',
  },
  {
    id: 'editing-content',
    question: 'Will I be able to update text and images myself after launch?',
    answer:
      'Absolutely. Depending on your preference, I can connect a clean headless CMS or storefront admin panel so your team can publish pages, update copy, or manage products without touching code—and I provide a walkthrough guide at handover.',
  },
  {
    id: 'support',
    question: 'Do you offer ongoing maintenance and post-launch support?',
    answer:
      'Every project includes a post-launch support window to address any adjustments after going live. For businesses that want continuous updates, new landing pages, or technical monitoring, optional monthly care plans are available without long-term lock-in.',
  },
];

export const BUDGET_OPTIONS = [
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'Not sure yet — advise me',
];

export const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 1 month',
  '1–3 months',
  'Flexible / Exploring',
];
