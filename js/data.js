/* Site content. One file, so real projects can be dropped in later without
   touching components. Everything in [square brackets] is a placeholder.

   Used by:
     - scripts/build-work.mjs  (generates work/<slug>/index.html + the home grid)
     - js/main.js              (the "Try a problem" picker)
   Keep it plain ES module data: no DOM, no imports. */

/* -------------------------------------------------------------- projects -- */

export const projects = [
  {
    slug: 'project-01',
    number: '01',
    name: '[Project name]',
    category: 'Restaurant website',
    year: '[Year]',
    summary: '[One line on what it does and who it’s for]',
    lead: '[One sentence: what it is, who it’s for, and what it changed for them.]',
    client: '[Client name]',
    role: 'Design and development',
    stack: '[Tech stack]',
    liveUrl: '[project-url.com]',
    tint: '#10131C',
    images: { cover: '', hero: '', desktop: '', phone: '', wide: '', caption: '[Caption: what we’re looking at.]' },
    problem: '[Describe the problem in the client’s words. What was slow, broken or missing, and what it was costing them.]',
    solution1: { name: '[What we built on the website]', description: '[What customers see and use.]' },
    solution2: { name: '[What it connects to behind the scenes]', description: '[The systems it connects to, and the time it saves the team.]' },
    build: '[A short paragraph on the build: the approach, the key decisions, and anything clever under the hood.]',
    features: [
      { title: '[Feature one]', description: '[One line on what it does for the user.]' },
      { title: '[Feature two]', description: '[One line on what it does for the user.]' },
      { title: '[Feature three]', description: '[One line on what it does for the user.]' },
      { title: '[Feature four]', description: '[One line on what it does for the user.]' }
    ],
    result: {
      quote: '[What changed for the client after launch. Use their words if you have them.]',
      attribution: '[Client name], [Role, Company]'
    }
  },
  {
    slug: 'project-02',
    number: '02',
    name: '[Project name]',
    category: 'Small business website',
    year: '[Year]',
    summary: '[One line on what it does and who it’s for]',
    lead: '[One sentence: what it is, who it’s for, and what it changed for them.]',
    client: '[Client name]',
    role: 'Design and development',
    stack: '[Tech stack]',
    liveUrl: '[project-url.com]',
    tint: '#1A130E',
    images: { cover: '', hero: '', desktop: '', phone: '', wide: '', caption: '[Caption: what we’re looking at.]' },
    problem: '[Describe the problem in the client’s words. What was slow, broken or missing, and what it was costing them.]',
    solution1: { name: '[What we built on the website]', description: '[What customers see and use.]' },
    solution2: { name: '[What it connects to behind the scenes]', description: '[The systems it connects to, and the time it saves the team.]' },
    build: '[A short paragraph on the build: the approach, the key decisions, and anything clever under the hood.]',
    features: [
      { title: '[Feature one]', description: '[One line on what it does for the user.]' },
      { title: '[Feature two]', description: '[One line on what it does for the user.]' },
      { title: '[Feature three]', description: '[One line on what it does for the user.]' },
      { title: '[Feature four]', description: '[One line on what it does for the user.]' }
    ],
    result: {
      quote: '[What changed for the client after launch. Use their words if you have them.]',
      attribution: '[Client name], [Role, Company]'
    }
  },
  {
    slug: 'project-03',
    number: '03',
    name: '[Project name]',
    category: 'Organization website',
    year: '[Year]',
    summary: '[One line on what it does and who it’s for]',
    lead: '[One sentence: what it is, who it’s for, and what it changed for them.]',
    client: '[Client name]',
    role: 'Design and development',
    stack: '[Tech stack]',
    liveUrl: '[project-url.com]',
    tint: '#14141A',
    images: { cover: '', hero: '', desktop: '', phone: '', wide: '', caption: '[Caption: what we’re looking at.]' },
    problem: '[Describe the problem in the client’s words. What was slow, broken or missing, and what it was costing them.]',
    solution1: { name: '[What we built on the website]', description: '[What customers see and use.]' },
    solution2: { name: '[What it connects to behind the scenes]', description: '[The systems it connects to, and the time it saves the team.]' },
    build: '[A short paragraph on the build: the approach, the key decisions, and anything clever under the hood.]',
    features: [
      { title: '[Feature one]', description: '[One line on what it does for the user.]' },
      { title: '[Feature two]', description: '[One line on what it does for the user.]' },
      { title: '[Feature three]', description: '[One line on what it does for the user.]' },
      { title: '[Feature four]', description: '[One line on what it does for the user.]' }
    ],
    result: {
      quote: '[What changed for the client after launch. Use their words if you have them.]',
      attribution: '[Client name], [Role, Company]'
    }
  },
  {
    slug: 'project-04',
    number: '04',
    name: '[Project name]',
    category: 'Custom software',
    year: '[Year]',
    summary: '[One line on what it does and who it’s for]',
    lead: '[One sentence: what it is, who it’s for, and what it changed for them.]',
    client: '[Client name]',
    role: 'Design and development',
    stack: '[Tech stack]',
    liveUrl: '[project-url.com]',
    tint: '#11161A',
    images: { cover: '', hero: '', desktop: '', phone: '', wide: '', caption: '[Caption: what we’re looking at.]' },
    problem: '[Describe the problem in the client’s words. What was slow, broken or missing, and what it was costing them.]',
    solution1: { name: '[What we built on the website]', description: '[What customers see and use.]' },
    solution2: { name: '[What it connects to behind the scenes]', description: '[The systems it connects to, and the time it saves the team.]' },
    build: '[A short paragraph on the build: the approach, the key decisions, and anything clever under the hood.]',
    features: [
      { title: '[Feature one]', description: '[One line on what it does for the user.]' },
      { title: '[Feature two]', description: '[One line on what it does for the user.]' },
      { title: '[Feature three]', description: '[One line on what it does for the user.]' },
      { title: '[Feature four]', description: '[One line on what it does for the user.]' }
    ],
    result: {
      quote: '[What changed for the client after launch. Use their words if you have them.]',
      attribution: '[Client name], [Role, Company]'
    }
  }
];

/* ------------------------------------------------- "Try a problem" cards -- */

/* a = Solution 1 · On your website (blue)
   b = Solution 2 · Behind the scenes (orange) */
export const problems = [
  {
    problem: 'Our online menu is always wrong',
    a: {
      title: 'A menu that’s always right',
      body: 'A fast, good-looking menu page with photos, prices and dietary tags, made for phones.'
    },
    b: {
      title: 'Synced with your POS',
      body: 'Change a price or mark an item sold out in your POS, and the website updates on its own. No retyping.'
    }
  },
  {
    problem: 'Orders only come through apps',
    a: {
      title: 'Ordering on your own site',
      body: 'Customers order and pay on your website, under your brand, from any phone.'
    },
    b: {
      title: 'Straight into your kitchen',
      body: 'Orders land in your POS and kitchen like any other ticket, so nobody retypes a thing.'
    }
  },
  {
    problem: 'Sign-ups happen over text',
    a: {
      title: 'Online registration',
      body: 'A clear sign-up page with schedules, fees and everything people usually text you about.'
    },
    b: {
      title: 'Rosters and payments, handled',
      body: 'Sign-ups, payments and rosters flow into one place you can manage, with reminders sent automatically.'
    }
  }
];
