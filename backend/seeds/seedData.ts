import { Project, type IProject } from '../models/Project.ts';
import { Service, type IService } from '../models/Service.ts';
import { isDatabaseConnected } from '../config/db.ts';

export const SEED_SERVICES: IService[] = [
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
    order: 1,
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
    order: 2,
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
    order: 3,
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
    order: 4,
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
    order: 5,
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
    order: 6,
  },
];

export const SEED_PROJECTS: IProject[] = [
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
    order: 1,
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
    order: 2,
  },
];

export async function seedDatabase(): Promise<void> {
  if (!isDatabaseConnected()) return;

  const projectOps = SEED_PROJECTS.map((project) => ({
    updateOne: {
      filter: { id: project.id },
      update: { $setOnInsert: project },
      upsert: true,
    },
  }));
  await Project.bulkWrite(projectOps);

  const serviceOps = SEED_SERVICES.map((service) => ({
    updateOne: {
      filter: { id: service.id },
      update: { $setOnInsert: service },
      upsert: true,
    },
  }));
  await Service.bulkWrite(serviceOps);
}
