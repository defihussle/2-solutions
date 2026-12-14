/* Site content. One file, so real projects can be dropped in later without
   touching components. Everything in [square brackets] is a placeholder.

   Used by:
     - scripts/build-work.mjs  (builds every page: project pages, the work
                                grid, the brand logos)
     - js/main.js              (the "Try a problem" picker)

   A project with `draft: true` is left out of the site entirely (no card,
   no page, not in the sitemap) until it is real.
   Keep it plain ES module data: no DOM, no imports. */

/* -------------------------------------------------------------- projects -- */

export const projects = [
  /* Real project, approved by the owner (Dec 12 2026). Facts only: taken
     from the live site and its code. No client quote yet, so `result` is
     null and the page leaves that section out. */
  {
    slug: 'tacos-de-princesa',  /* was project-01; _redirects forwards the old address */
    number: '01',
    name: 'Tacos De Princesa',
    category: 'Restaurant website',
    year: '2026',
    summary: 'A downtown Toronto taqueria’s website, with pickup ordering that goes straight into their Clover POS.',
    lead: 'A website and online ordering for a Mexican taqueria with two downtown Toronto locations. Customers order and pay on the site, and the ticket prints in the kitchen.',
    client: 'Tacos De Princesa',
    role: 'Design and development',
    /* What we did, in plain words. No tech stack or internal process on the
       site (owner's call): case studies describe what the client gets. */
    services: 'Website · Online ordering · POS integration',
    liveUrl: 'tacosprincesa.ca',
    tint: '#10131C',
    /* Silent order demo: the real site from the home page to "Order
       confirmed", with made-up details and a Demo badge (nothing charged).
       One master, cut three ways; each loops with no jump (the last half
       second fades back into the first frame).
       card: home page card · hero: project page (16:9)
       heroTall: project page on phones (4:5), so the phone isn't tiny. */
    video: {
      label: 'A demo order on the Tacos De Princesa website, from the menu to the order confirmation',
      /* The home card plays the tall cut: its phone screen has the most
         pixels (442px wide) of the three. */
      card: {
        webm: '/assets/work/tacos-princesa-order-tall.webm',
        mp4: '/assets/work/tacos-princesa-order-tall.mp4',
        poster: '/assets/work/tacos-princesa-order-tall-poster.jpg',
        /* where the phone screen sits in this 864x1080 video (1px inside
           its edge): the home card shows only this, inside a drawn phone */
        screen: { x: 211, y: 61, w: 442, h: 958, frameW: 864, frameH: 1080 },
        /* the two glass callouts beside the phone: 1 = On your website
           (blue), 2 = Behind the scenes (orange) */
        callouts: [
          'Order and pay online',
          'Tickets go straight into Clover'
        ]
      },
      hero: {
        webm: '/assets/work/tacos-princesa-order-wide.webm',
        mp4: '/assets/work/tacos-princesa-order-wide.mp4',
        poster: '/assets/work/tacos-princesa-order-wide-poster.jpg'
      },
      heroTall: {
        webm: '/assets/work/tacos-princesa-order-tall.webm',
        mp4: '/assets/work/tacos-princesa-order-tall.mp4',
        poster: '/assets/work/tacos-princesa-order-tall-poster.jpg'
      }
    },
    images: {
      cover: '',
      hero: '',
      desktop: '/assets/work/tacos-princesa-desktop.webp',
      phone: '/assets/work/tacos-princesa-phone.webp',
      wide: '/assets/work/tacos-princesa-wide.webp',
      caption: 'The live site: the home page on a laptop and a phone, then the menu.'
    },
    problem: 'Downtown lunch crowds want to order ahead and skip the line. The restaurant needed a website as good as its food, with ordering that lands in the kitchen like any order taken at the counter.',
    solution1: {
      name: 'A website with ordering built in',
      description: 'The full menu on the home page, both locations with hours and directions, a catering form, and a three-step order page: menu, pickup, payment.'
    },
    solution2: {
      name: 'Orders straight into Clover',
      description: 'Every paid order goes straight into their Clover POS and prints in the kitchen, so nobody retypes anything.'
    },
    build: 'A fast website with ordering built in from the start. Customers order and pay on the restaurant’s own site, and each order lands in the kitchen like one taken at the counter: no retyping, and no ordering app taking a cut.',
    features: [
      { title: 'Menu on the home page', description: 'Every dish with its price, and quick links to each part of the menu.' },
      { title: 'Order ahead for pickup', description: 'Customers pick their dishes and options, see the total and pay by card.' },
      { title: 'Straight to the kitchen', description: 'Orders arrive in the POS and print in the kitchen. Online ordering opens and closes with the store.' },
      { title: 'Secure checkout', description: 'Card payments on a secure checkout, and an alert to staff if anything needs attention.' }
    ],
    result: null
  },
  {
    slug: 'project-02',
    draft: true,  /* placeholder: hidden from the site until it is a real project */
    number: '02',
    name: '[Project name]',
    category: 'Custom software',
    year: '[Year]',
    summary: '[One line on what it does and who it’s for]',
    lead: '[One sentence: what it is, who it’s for, and what it changed for them.]',
    client: '[Client name]',
    role: 'Design and development',
    services: '[What we did, e.g. Custom software · Dashboard]',
    liveUrl: '[project-url.com]',
    tint: '#1A130E',
    images: { cover: '', hero: '', desktop: '', phone: '', wide: '', caption: '[Caption: what we’re looking at.]' },
    problem: '[Describe the problem in the client’s words. What was slow, broken or missing, and what it was costing them.]',
    solution1: { name: '[What we built on the website]', description: '[What customers see and use.]' },
    solution2: { name: '[What it connects to behind the scenes]', description: '[The systems it connects to, and the time it saves the team.]' },
    build: '[A short paragraph on what the client got and what it changed for them. No tech stack or internal process.]',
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

/* ----------------------------------------- "Brands we've worked with" -- */

/* Owner-approved names only (see CLAUDE.md). Logos are light versions for the
   dark site, 112px tall, in assets/brands/. Each links to the live site. */
export const brands = [
  { name: 'Narcos Tacos', url: 'https://narcostacos.ca', logo: '/assets/brands/narcos-tacos.webp', width: 913, height: 112 },
  { name: 'Tacos De Princesa', url: 'https://tacosprincesa.ca', logo: '/assets/brands/tacos-de-princesa.webp', width: 723, height: 112 },
  { name: 'Sultan’s Mediterranean Grill', url: 'https://sultansgrill.ca', logo: '/assets/brands/sultans-grill.webp', width: 329, height: 112 }
];

/* ------------------------------------------------- "Try a problem" cards -- */

/* a = Solution 1 · On your website (blue)
   b = Solution 2 · Behind the scenes (orange) */
export const problems = [
  {
    problem: 'Our website barely works',
    a: {
      title: 'A fast, modern rebuild',
      body: 'A new site that loads fast, looks right on every phone and makes it obvious how to order, book or get in touch.'
    },
    b: {
      title: 'Connected and looked after',
      body: 'We hook it into your POS and the tools you use so it stays up to date by itself, then keep it running on a care plan.'
    }
  },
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
    problem: 'We need something specific',
    a: {
      title: 'Exactly what you pictured',
      body: 'Tell us the idea. We design the screens your customers or staff will use, on the web or as a phone app.'
    },
    b: {
      title: 'Custom software behind it',
      body: 'We build the system from scratch around how your business works, and connect it to your POS and the tools you already use.'
    }
  }
];
