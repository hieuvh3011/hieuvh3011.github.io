/* ══════════════════════════════════════════
   Client-facing content for the landing page.
   Text wrapped in [[double brackets]] is a placeholder —
   it renders highlighted so it can't slip into production unnoticed.
   ══════════════════════════════════════════ */

const CONFIG = {
  name: 'Henry Vu',
  fullName: 'Vu Huy Hieu (Henry Vu)',
  email: 'hieu.vh301195@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vu-huy-hieu-301195/',
  github: 'https://github.com/hieuvh3011',
  // Paste your Calendly / Cal.com link here. While empty, "Book a call" falls back to email.
  bookingUrl: ''
};

/* Each audience swaps the concerns, the case studies and the highlighted offer.
   Share a specific version with ?for=startup or ?for=business */
const AUDIENCES = {
  startup: {
    label: "I'm a startup founder",
    concernsTitle: 'Founders usually worry about <em>four things.</em>',
    concernsLede: 'You have an idea and a budget that has to last until launch. This is how I keep both safe.',
    concerns: [
      {
        fear: "I'm not technical. How do I know what's actually being built?",
        answer: 'Every week you get a working build on your own phone, plus a short plain-English update. You judge progress by using the app, not by reading reports.'
      },
      {
        fear: "I'm scared of burning the budget before we launch.",
        answer: 'We cut the scope down to the smallest version that real users can download and pay for, and agree it in writing before I write a line of code.'
      },
      {
        fear: 'What if the developer disappears halfway?',
        answer: 'The code lives in your GitHub from day one, and every account (App Store, Google Play, servers) is in your name. You are never locked in to me.'
      },
      {
        fear: 'Will it hold up once real users arrive?',
        answer: 'I bring the same habits I used on banking and healthcare apps: automated tests, crash monitoring and a proper release process. You get those from the first version.'
      }
    ],
    workLede: 'Products I built from scratch or rebuilt for fast-moving companies.',
    cases: ['shareable-assets', 'vault22', 'probit', 'maydocsach-ecommerce'],
    offer: 'mvp'
  },

  business: {
    label: 'I run a business',
    concernsTitle: 'Businesses usually ask <em>four things</em> first.',
    concernsLede: 'You already have systems, stakeholders and compliance rules. This is how I fit in without adding risk.',
    concerns: [
      {
        fear: 'It has to work with the systems we already run.',
        answer: "I've integrated with core banking platforms, hospital systems and payment gateways. We map integrations in week one, so they don't surprise us in week ten."
      },
      {
        fear: "Security and compliance aren't optional for us.",
        answer: "I've shipped PCI-DSS payments, encrypted storage and audit trails in healthcare, insurance and banking apps. They're part of the plan from the start, not added at the end."
      },
      {
        fear: 'Who maintains it after launch?',
        answer: 'You get written documentation, a handover session for your team, and an optional support retainer. Your own developers can take over at any time.'
      },
      {
        fear: 'Our stakeholders need visibility.',
        answer: 'Weekly demos, a shared task board, and written progress notes your managers can forward without editing.'
      }
    ],
    workLede: 'Apps I built for banks, insurers and hospitals.',
    cases: ['thomson-touch', 'mypru', 'vietcombank-onboarding', 'nab-business-lending'],
    offer: 'product'
  }
};

/* Short, client-language case studies. `id` links to the full write-up on project-detail.html */
const CASES = {
  'shareable-assets': {
    client: 'Shareable Assets',
    sector: 'Fintech · Singapore',
    year: '2021–2023',
    problem: 'The founders wanted retail investors to buy fractions of real estate and bonds, and needed a secure, regulated app built from zero by a small team.',
    role: 'Set up the whole foundation (app, backend, CI/CD) and built the Flutter investment app with biometric login and certificate pinning.',
    result: 'Live on App Store and Google Play. [[Add a number: users, assets listed or funding raised]]',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/vn/app/shareable-asset/id1476483122' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.bluewhale.sa' }
    ]
  },
  'vault22': {
    client: 'Vault22',
    sector: 'Personal finance · UAE',
    year: '2024–2025',
    problem: 'They needed one finance app across iOS, Android and web, and a way to test product ideas quickly before committing budget to them.',
    role: 'Built mobile (Flutter) and web (React) on a shared design system, and turned product ideas into working prototypes within days.',
    result: 'Launched on iOS, Android and web. [[Add a number: users or time from idea to release]]',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/vn/app/vault22-uae/id6751945237?l=vi' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.vault22.next.uae&hl=vi' },
      { label: 'Website', url: 'https://vault22.com/' }
    ]
  },
  'probit': {
    client: 'Probit Global',
    sector: 'Crypto exchange · South Korea',
    year: '2021–2022',
    problem: 'The exchange worked well on the web, but without a competitive mobile app traders were leaving for bigger competitors.',
    role: 'Led mobile development and worked directly with the client’s backend team, delivering a trading app that stays smooth while prices update many times per second.',
    result: 'Live on both stores, used by traders in 200+ countries.',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/vn/app/probit-global-mua-btc-eth/id6444780877?l=vi' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.probit.app.android2.release.global&hl=vi' }
    ]
  },
  'maydocsach-ecommerce': {
    client: 'MayDocSach',
    sector: 'E-commerce · Vietnam',
    year: '2020–2023',
    problem: 'They sold Kindle e-readers through marketplaces, with no control over their brand, pricing or customer experience.',
    role: 'Built it end to end: chose the stack, built the store, payments and shipping integrations, and set up hosting on AWS.',
    result: 'Running as the company’s own store at maydocsach.vn. [[Add a number: orders or revenue share vs. marketplaces]]',
    links: [
      { label: 'Website', url: 'https://www.maydocsach.vn/' }
    ]
  },
  'thomson-touch': {
    client: 'Thomson Medical',
    sector: 'Healthcare · Singapore',
    year: '2023–2025',
    problem: 'Patients had to call or visit to book appointments, get admitted or pay, and staff were working across fragmented legacy tools.',
    role: 'Tech Lead. I architected the super-app, integrated Adyen payments under PCI-DSS, and set engineering standards for a 35-person team.',
    result: 'Live on App Store and Google Play: booking, admissions and payments in one app. [[Add a number: downloads or monthly bookings]]',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/vn/app/thomson-touch/id6736971996' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.thomsonmedical.thomsontouch' }
    ]
  },
  'mypru': {
    client: 'Prudential',
    sector: 'Insurance · Asia & Africa',
    year: '2022–2023',
    problem: 'Policies, payments and travel insurance were spread across separate channels, and several teams needed to build inside one app without blocking each other.',
    role: 'Architected the modular super-app structure, which let each feature team build, test and ship independently.',
    result: 'Prudential’s customer app on both stores, with app launch kept under 2 seconds as modules were added.',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/vn/app/pruonline/id1401799980' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=zm.co.prudential.mypru&hl=vi' }
    ]
  },
  'vietcombank-onboarding': {
    client: 'Vietcombank',
    sector: 'Banking · Vietnam',
    year: '2022–2023',
    problem: 'Opening an account at a branch meant paper forms: slow for customers, error-prone for tellers and hard to audit.',
    role: 'Developed the teller tablet app, including the native integration with the citizen ID card reader and an offline mode for unreliable branch networks.',
    result: 'Deployed to branches nationwide. [[Add a number: onboarding time before vs. after]]',
    links: []
  },
  'nab-business-lending': {
    client: 'National Australia Bank',
    sector: 'Banking · Australia',
    year: '2025–now',
    problem: 'Business-loan workflows for bank staff, running under strict regulatory review and with limited release windows.',
    role: 'Frontend engineer on a 12-person team, shipping lending features behind feature flags so each release can be approved safely.',
    result: 'In production, used by NAB business-banking staff across Australia.',
    links: []
  }
};
