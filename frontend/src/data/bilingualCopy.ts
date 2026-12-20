export type Language = 'en' | 'ta';

export interface SceneChapterMeta {
  id: 'scene-intro' | 'scene-services' | 'scene-projects' | 'scene-contact';
  number: string;
  sectionId: string;
  label: Record<Language, string>;
  cameraNote: Record<Language, string>;
}

export const SCENE_CHAPTERS: SceneChapterMeta[] = [
  {
    id: 'scene-intro',
    number: '01',
    sectionId: 'top',
    label: { en: 'Introduction', ta: 'அறிமுகம்' },
    cameraNote: {
      en: 'Digital universe, portrait cockpit & glowing orb',
      ta: '3D டிஜிட்டல் உலகம், போர்ட்ரெய்ட் & ஒளிரும் கோளம்',
    },
  },
  {
    id: 'scene-services',
    number: '02',
    sectionId: 'services',
    label: { en: 'Services', ta: 'சேவைகள்' },
    cameraNote: {
      en: 'Camera glides into floating 3D service panels',
      ta: 'மிதக்கும் 3D சேவைப் பலகைகளுக்கு கேமரா பயணம்',
    },
  },
  {
    id: 'scene-projects',
    number: '03',
    sectionId: 'projects',
    label: { en: 'Projects', ta: 'திட்டங்கள்' },
    cameraNote: {
      en: '3D holographic website mockup screens',
      ta: '3D ஹாலோகிராபிக் இணையதள திரை காட்சி',
    },
  },
  {
    id: 'scene-contact',
    number: '04',
    sectionId: 'contact',
    label: { en: 'Contact', ta: 'தொடர்பு' },
    cameraNote: {
      en: 'Orbital convergence & project inquiry portal',
      ta: 'அனைத்து 3D கூறுகளும் இணையும் தொடர்பு பகுதி',
    },
  },
];

export const UI_COPY = {
  nav: {
    home: { en: 'Home', ta: 'முகப்பு' },
    services: { en: 'Services', ta: 'சேவைகள்' },
    projects: { en: 'Projects', ta: 'திட்டங்கள்' },
    about: { en: 'About', ta: 'என்னைப் பற்றி' },
    contact: { en: 'Contact', ta: 'தொடர்பு' },
    cta: { en: 'Start a Project', ta: 'திட்டம் தொடங்கு' },
  },
  hero: {
    kicker: {
      en: 'Mayilvanan.V · Creative 3D Web Developer',
      ta: 'Mayilvanan.V · கிரியேட்டிவ் 3D வெப் டெவலப்பர்',
    },
    line1: { en: 'I Build', ta: 'வணிக வளர்ச்சிக்கான' },
    line2: { en: 'Digital Experiences', ta: 'நவீன 3D இணையதள' },
    line3: { en: 'That Grow Businesses', ta: 'அனுபவங்களை உருவாக்குகிறேன்' },
    subline: {
      en: 'Web Development · E-Commerce · Social Media Marketing · Branding & SEO',
      ta: 'வெப் டெவலப்மென்ட் · இ-காமர்ஸ் · சோசியல் மீடியா · பிராண்டிங் & SEO',
    },
    description: {
      en: 'Combining scroll-controlled 3D environments, conversion-focused design, and full-stack MERN engineering to scale your brand and turn visitors into clients.',
      ta: 'உங்கள் வணிகத்திற்கு புதிய வாடிக்கையாளர்களை ஈர்க்கும் வேகமான இணையதளங்கள், இ-காமர்ஸ் தளங்கள் மற்றும் scroll-controlled 3D அனுபவங்களை உருவாக்குகிறேன்.',
    },
    primaryCta: { en: 'Explore My Work', ta: 'பணிகளைப் பார்க்க' },
    secondaryCta: { en: "Let's Talk", ta: 'பேசுவோம்' },
    scrollPrompt: {
      en: 'Scroll to fly through 4 interactive 3D scenes',
      ta: '4 இன்டராக்டிவ் 3D காட்சிகளைப் பார்க்க Scroll செய்யுங்கள்',
    },
  },
  floatingPanels: [
    {
      title: { en: 'Web & MERN Development', ta: 'வெப் & MERN டெவலப்மென்ட்' },
      serviceMatch: 'Web Development & MERN Stack',
    },
    {
      title: { en: 'E-Commerce Stores', ta: 'இ-காமர்ஸ் தளங்கள்' },
      serviceMatch: 'E-Commerce Stores',
    },
    {
      title: { en: 'Social Media Marketing', ta: 'சோசியல் மீடியா மார்க்கெட்டிங்' },
      serviceMatch: 'Social Media Marketing',
    },
    {
      title: { en: 'Branding & UI/UX', ta: 'பிராண்டிங் & UI/UX' },
      serviceMatch: 'Branding & UI/UX Identity',
    },
  ],
  about: {
    kicker: { en: 'About Me', ta: 'என்னைப் பற்றி' },
    heading: {
      en: 'Bridging cinematic 3D craft and conversion-ready web engineering.',
      ta: 'சிறந்த 3D வடிவமைப்பையும் வணிக வளர்ச்சித் தொழில்நுட்பத்தையும் இணைக்கிறேன்.',
    },
    cta: { en: 'Schedule a Project Inquiry', ta: 'திட்ட ஆலோசனை பெறுங்கள்' },
  },
  services: {
    kicker: { en: 'Scene 02 · My Services', ta: 'காட்சி 02 · எனது சேவைகள்' },
    heading: {
      en: 'Focused web development built around real business growth.',
      ta: 'உங்கள் வணிகத்தை உயர்த்தும் முழுமையான இணையதள சேவைகள்.',
    },
    subtitle: {
      en: 'As you scroll into Scene 02, the 3D camera brings the floating service panels into focus. Select any service below to scope your project directly.',
      ta: 'நீங்கள் Scroll செய்யும்போது 3D கேமரா மிதக்கும் சேவைப் பலகைகளுக்கு அருகில் நகர்கிறது. கீழே உள்ள எந்தச் சேவையையும் தேர்ந்தெடுத்து உடனே பேசலாம்.',
    },
    discussCta: { en: 'Discuss Service', ta: 'விவாதிக்க' },
  },
  projects: {
    kicker: { en: 'Scene 03 · Live Projects', ta: 'காட்சி 03 · நேரடித் திட்டங்கள்' },
    heading: {
      en: 'Live client websites crafted for speed and clarity.',
      ta: 'வேகமும் தெளிவும் கொண்ட நேரடி வாடிக்கையாளர் இணையதளங்கள்.',
    },
    disclaimer: {
      en: 'Explore deployed production websites built for PVB Temple and Voraeclat—view the local Showcase previews or open each live website directly.',
      ta: 'PVB Temple மற்றும் Voraeclat ஆகியவற்றிற்காக உருவாக்கப்பட்ட நேரடி இணையதளங்களை இங்கே காணலாம்.',
    },
    inspectCta: { en: 'Open Output Page', ta: 'வெளியீட்டுப் பக்கம்' },
    buildSimilar: { en: 'Build Something Similar', ta: 'இதைப்போல் உருவாக்குக' },
  },
  contact: {
    kicker: { en: 'Scene 04 · Start Your Project', ta: 'காட்சி 04 · திட்டத்தைத் தொடங்குங்கள்' },
    heading: {
      en: 'Every element converges here — let us build your next website.',
      ta: 'உங்கள் வணிகத்தின் அடுத்த இணையதளத்தை ஒன்றாக உருவாக்குவோம்.',
    },
    subtitle: {
      en: 'Share your goals, timeline, and required service. I review every message personally and reply within one business day via email or WhatsApp.',
      ta: 'உங்கள் தேவைகள், கால அளவு மற்றும் சேவையைப் பகிரவும். 1 வேலை நாளுக்குள் நேரடியாகப் பதில் அளிக்கிறேன்.',
    },
    submitBtn: { en: 'Send Project Inquiry', ta: 'விண்ணப்பத்தை அனுப்பு' },
    whatsappBtn: { en: 'Chat on WhatsApp', ta: 'WhatsApp-ல் பேசவும்' },
  },
};
