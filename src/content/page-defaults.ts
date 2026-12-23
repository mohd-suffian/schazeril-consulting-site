// Built-in page text. Payload "Page copy" entries override any field that is filled in.
// navActive: which top-nav item is highlighted on the page (null for footer pages).
export type PageDefaults = {
  route: string
  metaTitle: string
  metaDescription: string
  navActive: string | null
  heroCaps?: string
  heroTitle?: string
  heroTitleEm?: string
  heroLead?: string
}

const BRAND = 'SCHAZERIL CONSULTING'

export const pageDefaults = {
  home: {
    route: '/',
    metaTitle: `${BRAND} | Building Organizations That Perform`,
    metaDescription:
      'SCHAZERIL CONSULTING is a boutique executive and organizational advisory firm in Malaysia, architecting the organizational systems that turn strategy into sustained performance.',
    navActive: '/',
    heroCaps: BRAND,
    heroTitle: 'Building Organizations',
    heroTitleEm: 'That Perform.',
    heroLead: 'Architecting the organizational systems that turn strategy into sustained performance.',
  },
  ideas: {
    route: '/ideas',
    metaTitle: `Ideas and Executive Insights | ${BRAND}`,
    metaDescription: 'Executive Insights and books from SCHAZERIL CONSULTING: perspectives that challenge conventional thinking about organizational performance.',
    navActive: '/ideas',
    heroCaps: 'Ideas',
    heroTitle: 'How SC',
    heroTitleEm: 'thinks.',
    heroLead: 'A distinctive way of looking at organizational challenges, beyond conventional functional or initiative-based interventions.',
  },
  books: {
    route: '/ideas/books',
    metaTitle: `Books | ${BRAND}`,
    metaDescription: 'Enough Change and What Change? Books by Schazeril Shamsuddin on organizational change and transformation.',
    navActive: '/ideas',
    heroCaps: 'Ideas · Books',
    heroTitle: 'Books by',
    heroTitleEm: 'Schazeril Shamsuddin.',
    heroLead: 'Practical perspectives on change, drawn from years of leading transformation from the inside.',
  },
  podcasts: {
    route: '/ideas/podcasts',
    metaTitle: `Video Podcasts | ${BRAND}`,
    metaDescription: 'Video podcasts and conversations from SCHAZERIL CONSULTING on organizational performance and transformation.',
    navActive: '/ideas',
    heroCaps: 'Ideas · Video Podcasts',
    heroTitle: 'Conversations',
    heroTitleEm: 'on record.',
    heroLead: 'Episodes and short videos on growth, organizational coherence and transformation.',
  },
  diagnosis: {
    route: '/diagnosis',
    metaTitle: `Diagnosis (OED) | ${BRAND}`,
    metaDescription: "SC's Organizational Effectiveness Diagnosis (OED) helps leaders understand how their organization is functioning and where attention is needed to improve performance.",
    navActive: '/diagnosis',
    heroCaps: 'Organizational Effectiveness Diagnosis (OED)',
    heroTitle: 'See beyond the symptoms.',
    heroTitleEm: "Understand what's really happening.",
    heroLead: '',
  },
  dialogue: {
    route: '/dialogue',
    metaTitle: `Dialogue | ${BRAND}`,
    metaDescription: 'SC Dialogues: facilitated conversations for business owners, executives and leadership teams. Scaling Without Chaos, Transformation That Sticks and Book Dialogues.',
    navActive: '/dialogue',
    heroCaps: 'Dialogue',
    heroTitle: 'Creating Space for',
    heroTitleEm: 'Better Conversations.',
    heroLead: 'Sometimes, the most valuable step toward improving an organization is to pause, question what we have always assumed and look at things differently.',
  },
  transform: {
    route: '/transform',
    metaTitle: `How We Help | ${BRAND}`,
    metaDescription: 'Three ways to engage SCHAZERIL CONSULTING: Conversation & Executive Dialogue, Enterprise Transformation Orchestration and Executive Advisory.',
    navActive: '/transform',
    heroCaps: 'Transform · How we help',
    heroTitle: 'From understanding',
    heroTitleEm: 'to action.',
    heroLead: 'Three ways to strengthen how your organization works, delivered by senior practitioners who stay close to the work.',
  },
  capability: {
    route: '/transform/capability',
    metaTitle: `Capability Development and Learning Programs | ${BRAND}`,
    metaDescription:
      'SC develops leaders, strengthens organizational capabilities and prepares people for the evolving demands of work, through flagship programs, focused modules and customized learning pathways.',
    navActive: '/transform',
    heroCaps: 'Transform · Capability development',
    heroTitle: 'Building the Capabilities to',
    heroTitleEm: 'Perform, Adapt and Grow.',
    heroLead: 'We develop leaders, strengthen organizational capabilities and prepare people for the evolving demands of work.',
  },
  about: {
    route: '/about',
    metaTitle: `About SC | ${BRAND}`,
    metaDescription: 'SCHAZERIL CONSULTING is a boutique executive and organizational advisory firm in Malaysia.',
    navActive: null,
    heroCaps: 'About SC',
    heroTitle: 'A boutique executive and',
    heroTitleEm: 'organizational advisory firm.',
    heroLead: 'SC helps organizations address the conditions that create operational friction, so strategy, growth and change translate into sustained performance.',
  },
  founder: {
    route: '/founder',
    metaTitle: `Founder: Schazeril Shamsuddin | ${BRAND}`,
    metaDescription: 'Schazeril Shamsuddin, Founder and Principal Consultant of SCHAZERIL CONSULTING PLT, former Head, Transformation at PETRONAS Chemicals Group Berhad.',
    navActive: null,
    heroCaps: 'Founder and Principal Consultant',
    heroTitle: 'Schazeril',
    heroTitleEm: 'Shamsuddin.',
    heroLead: 'Enterprise operating ecosystem architect. A practitioner who ran the system before advising on it.',
  },
  contact: {
    route: '/contact',
    metaTitle: `Start a Conversation | ${BRAND}`,
    metaDescription: 'Contact SCHAZERIL CONSULTING by form, email, phone or WhatsApp.',
    navActive: null,
    heroCaps: 'Contact',
    heroTitle: 'Start a',
    heroTitleEm: 'conversation.',
    heroLead: 'Tell us where your organization is today. We will come back with a straight view of where to start.',
  },
  privacy: {
    route: '/privacy',
    metaTitle: `Privacy Policy | ${BRAND}`,
    metaDescription: 'How SCHAZERIL CONSULTING PLT collects, uses and protects your personal data.',
    navActive: null,
    heroTitle: 'Privacy Policy',
    heroLead: 'How we collect, use and protect your personal data.',
  },
  confidentiality: {
    route: '/confidentiality',
    metaTitle: `Confidentiality and Data Protection | ${BRAND}`,
    metaDescription: 'How SCHAZERIL CONSULTING PLT protects client information.',
    navActive: null,
    heroTitle: 'Confidentiality & Data Protection',
    heroLead: 'What you share with us stays with us.',
  },
  terms: {
    route: '/terms',
    metaTitle: `Terms of Use and Copyright | ${BRAND}`,
    metaDescription: 'The terms for using the SCHAZERIL CONSULTING website and its content.',
    navActive: null,
    heroTitle: 'Terms of Use & Copyright',
    heroLead: 'The terms for using this website and its content.',
  },
} satisfies Record<string, PageDefaults>

export type PageKey = keyof typeof pageDefaults
