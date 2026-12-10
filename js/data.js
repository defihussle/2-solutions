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
    category: 'Internal tool',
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
    solutionA: { name: '[Option A name]', description: '[What this option was, and why it was the faster or cheaper route.]' },
    solutionB: { name: '[Option B name]', description: '[What this option was, and why the client picked it.]' },
    chosen: 'B',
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
    category: 'Client portal',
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
    solutionA: { name: '[Option A name]', description: '[What this option was, and why it was the faster or cheaper route.]' },
    solutionB: { name: '[Option B name]', description: '[What this option was, and why the client picked it.]' },
    chosen: 'B',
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
    category: 'Dashboard',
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
    solutionA: { name: '[Option A name]', description: '[What this option was, and why it was the faster or cheaper route.]' },
    solutionB: { name: '[Option B name]', description: '[What this option was, and why the client picked it.]' },
    chosen: 'A',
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
    category: 'Website',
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
    solutionA: { name: '[Option A name]', description: '[What this option was, and why it was the faster or cheaper route.]' },
    solutionB: { name: '[Option B name]', description: '[What this option was, and why the client picked it.]' },
    chosen: 'A',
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

export const problems = [
  {
    problem: 'We track jobs on a whiteboard',
    a: {
      title: 'A ready-made job board',
      body: 'We pick and set up a proven job-tracking tool, import your current jobs and train your team. Quick to launch, low monthly cost.'
    },
    b: {
      title: 'Your own job tracking app',
      body: 'Jobs, crews, photos and sign-offs from the field, in a system shaped exactly around how you work.'
    }
  },
  {
    problem: 'Quotes take us hours',
    a: {
      title: 'Smart quote templates',
      body: 'Templates that pull in your prices and client details automatically, so a quote takes minutes instead of hours.'
    },
    b: {
      title: 'A custom quoting tool',
      body: 'Your pricing rules, materials and margins built in, and accepted quotes turn straight into jobs.'
    }
  },
  {
    problem: 'Our data lives in spreadsheets',
    a: {
      title: 'Connected spreadsheets',
      body: 'Link the sheets you already use and automate the busywork, so totals and reports update themselves.'
    },
    b: {
      title: 'A live business dashboard',
      body: 'One web app that replaces the sheets: shared logins, real-time numbers and reports in a click.'
    }
  }
];
