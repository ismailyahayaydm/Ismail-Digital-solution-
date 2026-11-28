export interface AboutBlock {
  id: 'background' | 'skills' | 'experience' | 'goals';
  title: string;
  summary: string;
  highlights: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web Platform' | 'Upcoming Slot';
  isPlaceholder?: boolean;
  tagline: string;
  description: string;
  verifiedFeatures: string[];
  technologies: string[];
  screenshotUrl: string;
  screenshotAlt: string;
  liveDemoUrl: string;
  repositoryUrl: string;
}

export interface TestimonialSlot {
  id: string;
  slotLabel: string;
  clientCategory: string;
  placeholderQuote: string;
  statusNote: string;
  isPublished: boolean;
  clientName: string;
  clientRole: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'twitter' | 'instagram';
  label: string;
  url: string;
  handlePlaceholder: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    positioning: string;
    locationLabel: string;
    founderImageUrl: string;
    founderImageAlt: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    showcaseImageUrl: string;
    showcaseImageAlt: string;
    disciplines: string[];
  };
  about: {
    heading: string;
    intro: string;
    workspaceImageUrl: string;
    workspaceImageAlt: string;
    blocks: AboutBlock[];
  };
  services: {
    heading: string;
    intro: string;
    items: ServiceItem[];
  };
  projects: {
    heading: string;
    intro: string;
    items: ProjectItem[];
  };
  whyChooseMe: {
    heading: string;
    intro: string;
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  workProcess: {
    heading: string;
    intro: string;
    steps: {
      step: string;
      title: string;
      description: string;
    }[];
  };
  testimonials: {
    heading: string;
    intro: string;
    slots: TestimonialSlot[];
  };
  contact: {
    heading: string;
    intro: string;
    phoneDisplay: string;
    whatsappUrl: string;
    emailPlaceholder: string;
    availabilityNote: string;
    socials: SocialLink[];
  };
}

/**
 * ============================================================================
 * EASY-TO-EDIT SITE CONFIGURATION (Mobile & Desktop Friendly)
 * Edit values below or use the built-in "Manage Content" drawer in the footer.
 * ============================================================================
 */
export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brand: {
    name: 'Ismail Digital Solutions',
    positioning: 'Web Developer & Digital Solutions Provider',
    locationLabel: 'Serving Businesses Across Nigeria & Remote Clients',
    founderImageUrl: '/assets/aistudio/profile_cd91ac1b.jpg',
    founderImageAlt: 'Ismail, Founder of Ismail Digital Solutions',
  },
  hero: {
    headline: 'Building Digital Solutions for Modern Businesses.',
    subtitle:
      'I help businesses grow, connect with customers, and succeed online through professional websites, mobile applications, and innovative digital platforms.',
    primaryCta: 'Explore My Work',
    secondaryCta: 'Hire Me',
    showcaseImageUrl: '/src/assets/images/hero_digital_products_1795706012851.jpg',
    showcaseImageAlt:
      'Laptop and smartphone displaying modern business web and mobile digital platforms',
    disciplines: [
      'Website Development',
      'Business & E-Commerce Stores',
      'Mobile & Web Applications',
      'Custom Digital Platforms',
    ],
  },
  about: {
    heading: 'Practical Software Engineering Built Around Real Business Needs',
    intro:
      'I am passionate about technology, clean software development, and helping small businesses, startups, and entrepreneurs turn everyday operational problems into reliable digital products. Every site and platform I build is designed to load fast on mobile networks, present your brand with authority, and make it easy for customers to reach you.',
    workspaceImageUrl: '/src/assets/images/studio_craft_workspace_1795706014039.jpg',
    workspaceImageAlt: 'Digital engineering workstation with structured UI architecture',
    blocks: [
      {
        id: 'background',
        title: 'My Background',
        summary:
          'Dedicated web developer and digital solutions builder focused on modern frontend interfaces, responsive layouts, and accessible web platforms tailored for growing Nigerian and global businesses. (Editable in Site Manager)',
        highlights: [
          'Mobile-first engineering mindset built for real-world smartphones',
          'Focus on clarity, speed, and trustworthy visual presentation',
          'Structured, maintainable codebase easy to update and scale',
        ],
      },
      {
        id: 'skills',
        title: 'My Skills',
        summary:
          'Core technical capabilities applied across websites, business portals, e-commerce storefronts, and interactive web applications.',
        highlights: [
          'React, TypeScript, Tailwind CSS & Responsive UI Architecture',
          'Full-Stack Web Applications, REST APIs & Form Workflows',
          'SEO Fundamentals, Accessibility & Mobile Performance Optimization',
        ],
      },
      {
        id: 'experience',
        title: 'My Experience',
        summary:
          'Hands-on product development building practical web platforms—including JobLift Nigeria—alongside custom website architectures for businesses and entrepreneurs. Add specific client engagements or roles here as your portfolio expands.',
        highlights: [
          'Creator of JobLift Nigeria — AI-powered job application platform',
          'Designing mobile-ready business, service, and e-commerce templates',
          'End-to-end deployment, testing, and ongoing technical support',
        ],
      },
      {
        id: 'goals',
        title: 'My Professional Goals',
        summary:
          'To become a trusted technical partner for Nigerian SMEs, startups, and independent founders looking to establish credible digital infrastructure without unnecessary complexity.',
        highlights: [
          'Deliver dependable websites that convert visitors into WhatsApp & email inquiries',
          'Expand practical AI-assisted tools tailored for local markets',
          'Maintain transparent communication and long-term client reliability',
        ],
      },
    ],
  },
  services: {
    heading: 'Services Designed to Move Your Business Online with Confidence',
    intro:
      'Whether you are launching a new venture, upgrading an outdated website, or building a tailored web platform, each engagement is scoped clearly around your goals and budget.',
    items: [
      {
        number: '01',
        title: 'Website Development',
        description:
          'Clean, fast-loading websites engineered with modern web standards, responsive layouts, and SEO-ready structure so customers can find and trust your business.',
        deliverables: 'Custom Code · Mobile Responsive · SEO Foundations',
      },
      {
        number: '02',
        title: 'Business Website Design',
        description:
          'Credible corporate and SME websites structured to showcase your services, build immediate trust, and turn visitors into direct phone and WhatsApp inquiries.',
        deliverables: 'Brand Alignment · Service Pages · Lead Capture',
      },
      {
        number: '03',
        title: 'E-commerce Website Development',
        description:
          'Online stores built for clear product browsing, mobile checkout usability, order inquiries, and smooth customer experiences across Android, iOS, and desktop.',
        deliverables: 'Product Catalogs · Cart Flow · Payment & Order Integration',
      },
      {
        number: '04',
        title: 'Mobile Application Development',
        description:
          'Mobile-first applications and cross-platform experiences designed for smooth touch interaction, fast performance on everyday phones, and intuitive navigation.',
        deliverables: 'Android-Ready UX · Progressive Web & Mobile Interfaces',
      },
      {
        number: '05',
        title: 'Web Application Development',
        description:
          'Interactive browser-based software tools, client portals, booking systems, and business dashboards built with reliable frontend and backend architecture.',
        deliverables: 'Interactive UI · API Integration · Structured Data Handling',
      },
      {
        number: '06',
        title: 'Custom Digital Platforms',
        description:
          'Purpose-built platforms tailored around your unique workflow—such as AI-assisted productivity tools, community portals, or specialized service marketplaces.',
        deliverables: 'Tailored Architecture · Scalable Modules · User Workflows',
      },
      {
        number: '07',
        title: 'Website Maintenance and Support',
        description:
          'Ongoing updates, content edits, security checks, bug fixes, and performance monitoring so your website stays dependable after launch.',
        deliverables: 'Content Updates · Uptime Checks · Technical Assistance',
      },
    ],
  },
  projects: {
    heading: 'Selected Work & Upcoming Project Showcase',
    intro:
      'Every featured project highlights verified capabilities and real architecture. Additional slots are ready below as new client builds go live.',
    items: [
      {
        id: 'joblift-nigeria',
        title: 'JobLift Nigeria',
        category: 'Web Platform',
        isPlaceholder: false,
        tagline: 'AI-Powered Job Application Assistance Platform',
        description:
          'An AI-powered job application assistance platform designed to help Nigerian students, graduates, entry-level applicants, and remote job seekers prepare stronger job applications.',
        verifiedFeatures: [
          'Structured resume and CV preparation tailored for graduate and entry-level roles',
          'Guided cover letter drafting assistance aligned with specific job descriptions',
          'Application readiness guidance built for Nigerian applicants and remote job seekers',
          'Mobile-friendly interface accessible directly from Android smartphones and laptops',
        ],
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'AI Assistance'],
        screenshotUrl: '/src/assets/images/joblift_nigeria_showcase_1795706014178.jpg',
        screenshotAlt: 'JobLift Nigeria web platform shown on laptop and smartphone screens',
        liveDemoUrl: '',
        repositoryUrl: '',
      },
      {
        id: 'future-project-02',
        title: 'Future Project Slot 02 — Business & E-Commerce Platform',
        category: 'Upcoming Slot',
        isPlaceholder: true,
        tagline: 'Editable Placeholder for Next Completed Business Build',
        description:
          'Reserved portfolio slot for a Nigerian SME business website or online store. Replace this description, technology list, screenshot, and live URL in siteConfig.ts or the Content Manager when ready to publish.',
        verifiedFeatures: [
          'Editable project title, summary, and client category',
          'Support for verified feature bullets and live demo link',
          'Ready for desktop and mobile screenshots',
        ],
        technologies: ['React', 'Tailwind CSS', 'Responsive Design'],
        screenshotUrl: '/src/assets/images/hero_digital_products_1795706012851.jpg',
        screenshotAlt: 'Preview placeholder for an upcoming business web platform',
        liveDemoUrl: '',
        repositoryUrl: '',
      },
      {
        id: 'future-project-03',
        title: 'Future Project Slot 03 — Custom Web or Mobile Application',
        category: 'Upcoming Slot',
        isPlaceholder: true,
        tagline: 'Editable Placeholder for Upcoming Custom Digital Solution',
        description:
          'Reserved portfolio slot for a custom web application, booking portal, or mobile-first platform. Easily customizable directly from your phone via the built-in site editor.',
        verifiedFeatures: [
          'Clean modular layout ready for real project documentation',
          'Supports interactive preview modal or external live deployment URL',
          'Zero fabricated metrics—add verified deliverables upon completion',
        ],
        technologies: ['TypeScript', 'Node.js', 'Mobile-First UI'],
        screenshotUrl: '/src/assets/images/studio_craft_workspace_1795706014039.jpg',
        screenshotAlt: 'Preview placeholder for an upcoming custom digital application',
        liveDemoUrl: '',
        repositoryUrl: '',
      },
    ],
  },
  whyChooseMe: {
    heading: 'Why Businesses Choose Ismail Digital Solutions',
    intro:
      'Working directly with a dedicated developer means clear expectations, practical decisions, and software built to serve your customers rather than confuse them.',
    pillars: [
      {
        number: '01',
        title: 'Modern and Professional Designs',
        description:
          'Clean visual hierarchy, structured typography, and authoritative branding that help small and growing businesses look established from day one.',
      },
      {
        number: '02',
        title: 'Mobile-Friendly Development',
        description:
          'Built and tested first for Android smartphones and everyday mobile connections, then scaled cleanly across tablets and desktop monitors.',
      },
      {
        number: '03',
        title: 'User-Focused Solutions',
        description:
          'Every layout, button, and form is designed so your visitors immediately understand what you offer and how to contact or buy from you.',
      },
      {
        number: '04',
        title: 'Reliable Communication',
        description:
          'Direct, responsive updates via WhatsApp and email throughout planning, design, development, and post-launch support.',
      },
      {
        number: '05',
        title: 'Affordable Solutions',
        description:
          'Practical, transparent scoping tailored for Nigerian startups, SMEs, and entrepreneurs without bloated agency overhead.',
      },
      {
        number: '06',
        title: 'Commitment to Quality',
        description:
          'Careful attention to form validation, accessible contrast, clean code structure, and thorough pre-launch testing.',
      },
    ],
  },
  workProcess: {
    heading: 'A Clear Six-Step Process from Idea to Launch',
    intro:
      'Every project follows a structured workflow so you always know what is being built, when to review it, and what happens next.',
    steps: [
      {
        step: '01',
        title: 'Initial Consultation',
        description:
          'We discuss your business goals, target audience, timeline, and budget over WhatsApp, phone, or email.',
      },
      {
        step: '02',
        title: 'Understanding Client Requirements',
        description:
          'I document the exact pages, features, integrations, and content needed so there are no surprises during the build.',
      },
      {
        step: '03',
        title: 'Planning and Design',
        description:
          'Structure, navigation flow, and visual direction are mapped out cleanly for mobile and desktop screens before coding.',
      },
      {
        step: '04',
        title: 'Development',
        description:
          'Your website or application is engineered using clean, maintainable code with responsive layouts and working forms.',
      },
      {
        step: '05',
        title: 'Testing and Quality Assurance',
        description:
          'Every link, button, form validation rule, and layout breakpoint is tested across mobile phones and desktop browsers.',
      },
      {
        step: '06',
        title: 'Launch and Support',
        description:
          'Your digital solution goes live smoothly, backed by clear handover guidance and ongoing maintenance options.',
      },
    ],
  },
  testimonials: {
    heading: 'Client Feedback & Review Slots',
    intro:
      'Authentic client testimonials will be published here as verified projects conclude. Below are editable sample placeholders reserved for genuine reviews.',
    slots: [
      {
        id: 'testimonial-1',
        slotLabel: 'Sample Placeholder 01 · Business Website Client',
        clientCategory: 'Small & Medium Business',
        placeholderQuote:
          'Sample placeholder: Once a verified client completes a business website project with Ismail Digital Solutions, their genuine feedback and project outcome will be displayed here.',
        statusNote: 'Awaiting verified client review — editable in Site Manager',
        isPublished: false,
        clientName: '',
        clientRole: '',
      },
      {
        id: 'testimonial-2',
        slotLabel: 'Sample Placeholder 02 · Startup & Custom Platform',
        clientCategory: 'Startup Founder',
        placeholderQuote:
          'Sample placeholder: Reserved for verified founder feedback covering communication, mobile usability, and technical execution after project delivery.',
        statusNote: 'Awaiting verified client review — editable in Site Manager',
        isPublished: false,
        clientName: '',
        clientRole: '',
      },
      {
        id: 'testimonial-3',
        slotLabel: 'Sample Placeholder 03 · E-Commerce or Web App',
        clientCategory: 'Entrepreneur / Store Owner',
        placeholderQuote:
          'Sample placeholder: Authentic review space ready to showcase real client experiences without fabricated ratings or invented endorsements.',
        statusNote: 'Awaiting verified client review — editable in Site Manager',
        isPublished: false,
        clientName: '',
        clientRole: '',
      },
    ],
  },
  contact: {
    heading: 'Start Your Project or Request a Consultation',
    intro:
      'Have a business website, mobile app, e-commerce store, or custom digital platform in mind? Send your project details below or message me directly on WhatsApp for a fast response.',
    phoneDisplay: '08034415491',
    whatsappUrl: 'https://wa.me/2348034415491',
    emailPlaceholder: 'hello@ismaildigitalsolutions.com',
    availabilityNote: 'Available for new client websites, web applications, and digital consultations.',
    socials: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/ismail-yahayaydm',
        handlePlaceholder: '@ismail-yahayaydm',
      },
      {
        id: 'twitter',
        label: 'X / Twitter',
        url: 'https://x.com/PropStars2',
        handlePlaceholder: '@PropStars2',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/ismailyahayafx?bqrl=cXp3eWxqNTRjaXo5',
        handlePlaceholder: '@ismailyahayafx',
      },
      {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/ismailyahayaydm',
        handlePlaceholder: '@ismailyahayaydm',
      },
    ],
  },
};
