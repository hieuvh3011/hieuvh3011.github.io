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
   `platform` ('mobile' | 'tablet' | 'web') picks the screen frame; a case's screenshots should share one size.
   `workflow` (text, or a list of steps) fills the "How I worked" row; leave it out to hide the row.
   `detailId` links to the long write-up on project-detail.html (only for projects in projects-data.js). */
const CASES = {
  'elsa': {
    name: 'ELSA',
    platform: 'mobile',
    product: 'English speaking coach app',
    years: '2025–now',
    problem: "Marketing, sales, product and sometimes ELSA's leadership bring a steady flow of ideas and complaints about the web and mobile apps, and two engineers, me included, cover both. Every request has to become a clear ticket and a tested release, on top of keeping the Cloudflare and AWS setup running.",
    role: "Product engineer, which at ELSA means doing whatever keeps the product running: writing the code for web, mobile and backend, configuring Cloudflare and AWS, and working out each change with the team that asked for it. I write the Jira tickets myself and agree the edge cases before any code is written. I connected Claude to ELSA's Cloudflare, AWS, GitHub, Jira, Confluence and Google Console through MCP, and built eight agents on the company's Claude account, each with one job and a gate its work has to pass.",
    workflow: [
      "A Slack agent reads the team channels, turns complaints into prioritised Jira tickets and reports them to me. An advisor agent reads my meeting transcripts and each ticket, and lists the cases nobody has raised yet, which I settle with the stakeholders.",
      "Tests come first. A QA agent writes unit, UI and integration tests from the ticket, and a separate agent with none of its context checks them against the ticket. Nothing moves on below 98% coverage.",
      "A developer agent builds to my checklist: smallest change, no repetition, no needless comments, clean architecture in every service. A reviewer agent checks the code against that checklist only, and code merges once it passes the review and the tests.",
      "An automation agent keeps its own test repo. After each build it opens the web app, presses every button, diffs the UI and compares each API response. Then I check it by hand.",
      "An infrastructure agent works through Cloudflare, AWS and Firebase settings and logs with me. Every evening it reviews the week's logs and flags anything unusual, which becomes the next day's ticket.",
      "Once a week a tuning agent reads the other agents' logs and memory, tightens the steps that missed things and relaxes checks that cost more tokens than they were worth."
    ],
    result: "More than 100 features shipped across the web and mobile apps since I joined in July 2025. One of them is Meeting Companion: ELSA's AI joins the user's Google Meet calls and coaches their pronunciation and word choice, live during the call or afterwards from the recording.",
    status: 'Live on App Store and Google Play',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/elsa-speak-english-learning/id1083804886' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=us.nobarriers.elsa' },
      { label: 'Website', url: 'https://elsaspeak.com/' }
    ],
    shots: [
      'images/elsa/elsa_06_home-coaches.jpg',
      'images/elsa/elsa_10_meeting-companion.jpg',
      'images/elsa/elsa_09_scripted-conversation.jpg',
      'images/elsa/elsa_03_proficiency.jpg',
      'images/elsa/elsa_05_learning-path.jpg',
      'images/elsa/elsa_07_discover.jpg'
    ]
  },
  'fwd': {
    name: 'FWD Insurance',
    platform: 'tablet',
    product: 'Tablet sales app for insurance advisors, Thailand and Vietnam',
    years: '2026–now',
    problem: "FWD advisors in Thailand sell life insurance face to face on a tablet, going from a lead, through a needs analysis, to a quoted plan in one sitting. InsureX, a broker that sells FWD policies, also needed its advisors to see which leads were about to expire, log every call and track their week against target.",
    role: "Freelance full-stack developer maintaining every feature of an app shipped as ten partner-branded builds. The tablet app is React Native and TypeScript and the backend is Java and Spring Boot; for every feature I build both the screens and the backend API. I worked on FWD Vietnam's quotation forms and the full needs analysis flow, then moved to the lead team and built the lead dashboard, lead lists with expiry countdowns, call logging and the manager's lead reassignment flow.",
    workflow: "Within the tools the insurer approves (Claude Code and Copilot), I set up agents for this codebase. An analyst agent turns each spec into rules and open questions, a developer agent writes the smallest change that meets them, and a tester and a reviewer check it before I sign off. They work from a project knowledge base of 25 verified specs and 27 recorded decisions, so a new ticket starts from what was already agreed.",
    result: "38 lead stories and fixes shipped in 12 weeks. [[Add: go-live date, or how many advisors use it]]",
    status: 'Internal app for FWD advisors',
    links: [],
    shots: [
      'images/fwd/fwd_03_lead-tracking-week.jpg',
      'images/fwd/fwd_02_home-dashboard.jpg',
      'images/fwd/fwd_04_fna-advice-level.jpg',
      'images/fwd/fwd_05_fna-financial-status.jpg',
      'images/fwd/fwd_07_fna-assets-liabilities.jpg',
      'images/fwd/fwd_10_fna-concerns.jpg',
      'images/fwd/fwd_13_product-configurator.jpg',
      'images/fwd/fwd_14_fna-recommended-plan.jpg',
      'images/fwd/fwd_15_sales-illustration.jpg'
    ]
  },
  'vault22': {
    name: 'Vault22',
    platform: 'mobile',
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
    platform: 'mobile',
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
  { name: 'National Australia Bank', what: 'Business lending platform used by bank staff', years: '2025', detailId: 'nab-business-lending' },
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
        a: "Every change is reviewed by me and covered by automated tests before it merges. I only use AI tools the client has approved: Cursor at a bank, Claude Code and Copilot at an insurer, the company's own Claude account at ELSA."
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
