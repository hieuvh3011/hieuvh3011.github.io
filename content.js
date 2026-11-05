/* ══════════════════════════════════════════
   Client-facing content for the landing page.
   Text wrapped in [[double brackets]] is a placeholder: it renders
   highlighted so it can't slip into production unnoticed.
   ══════════════════════════════════════════ */

const CONFIG = {
  fullName: 'Vu Huy Hieu (Henry Vu)',
  email: 'hieu.vh301195@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vu-huy-hieu-301195/',
  github: 'https://github.com/hieuvh3011',
  // Paste your Calendly / Cal.com link here. While empty, "Book a call" opens an email instead.
  bookingUrl: ''
};

/* Apps shown as screenshots in the hero, in this order */
const SHOWCASE = ['elsa', 'fwd', 'vault22', 'thomson-touch'];

/* Case studies with screenshots.
   `detailId` links to the long write-up on project-detail.html (only for projects in projects-data.js). */
const CASES = {
  'elsa': {
    name: 'ELSA',
    product: 'English speaking coach app',
    years: '[[Years]]',
    problem: '[[What problem were ELSA or its learners facing that your work solved?]]',
    role: 'Full stack, from backend to mobile UI: [[the feature or module you owned]]. Built with an AI-first workflow, with me owning architecture, review and release.',
    result: '[[Result: what shipped, users reached, rating, or speed of delivery]]',
    status: 'Live on App Store and Google Play',
    links: [
      { label: 'App Store', url: '[[url]]' },
      { label: 'Google Play', url: '[[url]]' }
    ],
    shots: ['images/elsa/elsa_01.svg', 'images/elsa/elsa_02.svg', 'images/elsa/elsa_03.svg', 'images/elsa/elsa_04.svg']
  },
  'fwd': {
    name: 'FWD Insurance',
    product: 'Insurance app',
    years: '[[Years]]',
    problem: '[[What problem were FWD or its customers facing that your work solved?]]',
    role: 'Full stack, from backend to mobile UI: [[the feature or module you owned]]. Built with an AI-first workflow, with me owning architecture, review and release.',
    result: '[[Result: what shipped, customers reached, or process made faster]]',
    status: 'Live on App Store and Google Play',
    links: [
      { label: 'App Store', url: '[[url]]' },
      { label: 'Google Play', url: '[[url]]' }
    ],
    shots: ['images/fwd/fwd_01.svg', 'images/fwd/fwd_02.svg', 'images/fwd/fwd_03.svg', 'images/fwd/fwd_04.svg']
  },
  'vault22': {
    name: 'Vault22',
    product: 'Personal finance app, UAE',
    years: '2024–2025',
    problem: 'They needed one finance app across iOS, Android and web, and a way to test product ideas quickly before committing budget to them.',
    role: 'Built mobile (Flutter) and web (React) on a shared design system, and turned product ideas into working prototypes within days.',
    result: 'Launched on iOS, Android and web. [[Add a number: users, or time from idea to release]]',
    status: 'Live on App Store and Google Play',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/vn/app/vault22-uae/id6751945237?l=vi' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.vault22.next.uae&hl=vi' },
      { label: 'Website', url: 'https://vault22.com/' }
    ],
    shots: ['images/vault22/vault22_01.svg', 'images/vault22/vault22_02.svg', 'images/vault22/vault22_03.svg', 'images/vault22/vault22_04.svg'],
    detailId: 'vault22'
  },
  'thomson-touch': {
    name: 'Thomson Touch',
    product: 'Hospital super-app, Singapore',
    years: '2023–2025',
    problem: 'Patients had to call or visit to book appointments, get admitted or pay, and hospital staff were working across fragmented legacy tools.',
    role: 'Tech Lead. Architected the super-app, integrated Adyen payments under PCI-DSS, and set engineering standards for a 35-person team.',
    result: 'Booking, admissions and payments in one app for Thomson Medical patients. [[Add a number: downloads or monthly bookings]]',
    status: 'Live on App Store and Google Play',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/vn/app/thomson-touch/id6736971996' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.thomsonmedical.thomsontouch' }
    ],
    shots: ['images/thomson/thomson_02.jpg', 'images/thomson/thomson_01.jpg', 'images/thomson/thomson_04.jpg', 'images/thomson/thomson_07.jpg'],
    detailId: 'thomson-touch'
  }
};

/* Earlier work without screenshots: one line each */
const OTHER_WORK = [
  { name: 'National Australia Bank', what: 'Business lending platform used by bank staff', years: '2025–now', detailId: 'nab-business-lending' },
  { name: 'Prudential (MyPru)', what: 'Insurance super-app built by several teams at once', years: '2022–2023', detailId: 'mypru' },
  { name: 'Vietcombank', what: 'Tablet app that replaced paper forms for in-branch account opening', years: '2022–2023', detailId: 'vietcombank-onboarding' },
  { name: 'Probit Global', what: 'Real-time crypto trading app', years: '2021–2022', detailId: 'probit' },
  { name: 'Shareable Assets', what: 'Fractional investment app for real estate and bonds', years: '2021–2023', detailId: 'shareable-assets' },
  { name: 'MayDocSach', what: 'Online store for e-readers, including payments and shipping', years: '2020–2023', detailId: 'maydocsach-ecommerce' }
];

/* Each audience swaps the worries, the case-study order and the recommended offer.
   Share a specific version with ?for=startup (default) or ?for=business */
const AUDIENCES = {
  startup: {
    worriesTitle: 'What founders usually ask me first',
    worriesLede: 'You have an idea and a budget that has to last until launch. This is how I keep both safe.',
    worries: [
      {
        q: "I'm not technical. How will I know what's being built?",
        a: 'Every week you get a new build on your own phone and a short update in plain English. You judge progress by using the app, not by reading reports.'
      },
      {
        q: "I'm worried we'll run out of budget before launch.",
        a: 'Together we cut the scope down to the smallest version that real users can download and pay for, and we agree it in writing before any code is written.'
      },
      {
        q: 'You use AI to write code. Is the result any good?',
        a: 'AI writes the first draft. I design the architecture, review every change and make sure nothing ships without automated tests, which is how large engineering teams work today. AI changes the speed, not the standard.'
      },
      {
        q: 'What if you disappear halfway through?',
        a: 'The code lives in your GitHub from day one, and every account (App Store, Google Play, servers) is in your name. You can hand the project to anyone at any time.'
      }
    ],
    switchText: 'Running an established company?',
    switchLink: 'Read the version for businesses',
    switchTo: 'business',
    cases: ['elsa', 'vault22', 'fwd', 'thomson-touch'],
    offer: 'mvp'
  },

  business: {
    worriesTitle: 'What companies usually ask me first',
    worriesLede: 'You already have systems, stakeholders and compliance rules. This is how I fit in without adding risk.',
    worries: [
      {
        q: 'It has to work with the systems we already run.',
        a: "I've integrated apps with core banking platforms, hospital systems and payment gateways. We map every integration in week one, so none of them surprise us in week ten."
      },
      {
        q: "Security and compliance aren't optional for us.",
        a: "I've shipped PCI-DSS payments, encrypted storage and audit trails in healthcare, insurance and banking apps. They're in the plan from the start, not added at the end."
      },
      {
        q: 'Is AI-assisted development safe for our codebase?',
        a: 'Every change is reviewed by me and covered by automated tests before it merges. [[Describe which AI tools you use and how client code and data are protected.]]'
      },
      {
        q: 'Who maintains it after launch?',
        a: 'You get written documentation, a handover session for your team and an optional support retainer. Your own developers can take over at any time.'
      }
    ],
    switchText: 'Founder of an early-stage startup?',
    switchLink: 'Read the version for founders',
    switchTo: 'startup',
    cases: ['fwd', 'thomson-touch', 'elsa', 'vault22'],
    offer: 'product'
  }
};
