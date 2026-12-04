// All visible text for the English site lives here.
// To add Sinhala later: copy this file to `si.ts`, translate the strings,
// and register it in `src/content/index.ts`. Components never hard-code copy.

export const en = {
  locale: "en",
  meta: {
    title: "ByteLK | Websites, apps and ads for Sri Lankan business",
    description:
      "ByteLK is a Sri Lankan digital studio. We build fast websites, booking and ordering apps, and Facebook ads that bring customers to local businesses.",
  },
  nav: {
    links: [
      { href: "#services", label: "Services" },
      { href: "#process", label: "Process" },
      { href: "#work", label: "Work" },
      { href: "#pricing", label: "Pricing" },
      { href: "#faq", label: "FAQ" },
    ],
    cta: "Get a quote",
  },
  hero: {
    eyebrow: "Digital studio · Sri Lanka",
    titleTop: "We build the",
    titleScramble: ["digital side", "websites", "apps", "ads"],
    titleBottom: "of your business.",
    lead: "Websites, apps and Facebook ads for Sri Lankan shops, salons, restaurants and classes. Fast to load, easy to use, built to bring you customers.",
    primary: "Start a project",
    secondary: "See pricing",
    stats: [
      { value: 5, suffix: " days", label: "Starter site delivery" },
      { value: 24900, prefix: "Rs. ", label: "Websites from" },
      { value: 100, suffix: "%", label: "Mobile friendly" },
    ],
    scroll: "Scroll",
  },
  marquee: [
    "Websites",
    "Online shops",
    "Booking apps",
    "Android apps",
    "Facebook ads",
    "Flyers",
    "Logos",
    "Social media",
  ],
  services: {
    kicker: "01 / Services",
    title: "Everything your business needs online.",
    lead: "One team for your website, your app and your ads, so everything looks and works the same.",
    items: [
      {
        icon: "web",
        title: "Websites",
        body: "Landing pages and full business sites with WhatsApp, call and map buttons. Sinhala and English.",
        tag: "from Rs. 24,900",
      },
      {
        icon: "shop",
        title: "Online shops",
        body: "Sell up to 100 products with cart, cash on delivery, bank transfer and card payments.",
        tag: "from Rs. 119,000",
      },
      {
        icon: "app",
        title: "Booking & ordering apps",
        body: "Customers book or order from their phone. You see every order in one simple list.",
        tag: "from Rs. 95,000",
      },
      {
        icon: "android",
        title: "Android apps",
        body: "Your own Play Store app with an admin panel to manage products, orders and customers.",
        tag: "from Rs. 220,000",
      },
      {
        icon: "ads",
        title: "Facebook ads",
        body: "Audience, ad design and a weekly report. We find the people near you who are ready to buy.",
        tag: "Rs. 12,000 / month",
      },
      {
        icon: "design",
        title: "Flyers, posts & logos",
        body: "Print-ready flyers, monthly social media packs and a logo that people remember.",
        tag: "from Rs. 3,500",
      },
    ],
  },
  process: {
    kicker: "02 / Process",
    title: "From first chat to launch, step by step.",
    steps: [
      {
        n: "01",
        title: "Talk",
        body: "Tell us about your business on WhatsApp or a call. We suggest the right package and a fixed price.",
      },
      {
        n: "02",
        title: "Design",
        body: "We send you a design first. You ask for changes until it feels right. 50% advance to start.",
      },
      {
        n: "03",
        title: "Build",
        body: "We build it fast, test on real phones and set up your domain, hosting and Google profile.",
      },
      {
        n: "04",
        title: "Launch & grow",
        body: "Go live, pay the balance, then grow with ads, posts and a care plan if you want one.",
      },
    ],
  },
  work: {
    kicker: "03 / Work",
    title: "Sample projects.",
    lead: "Demo projects we designed to show what your business could look like. The businesses are fictional.",
    badge: "Sample",
    items: [
      { img: "/work/salon.jpg", title: "Sanduni Salon", type: "Salon website", place: "Maharagama" },
      { img: "/work/restaurant.jpg", title: "Kithul Rest", type: "Restaurant & rest house", place: "Ella" },
      { img: "/work/tuition.jpg", title: "Pragna Science Academy", type: "Tuition class website", place: "Gampaha" },
      { img: "/work/app-demo.jpg", title: "Kottu Corner", type: "Food ordering app", place: "Nugegoda", tall: true },
      { img: "/work/flyers.jpg", title: "Social post pack", type: "Facebook & Instagram posts", place: "Design" },
    ],
  },
  pricing: {
    kicker: "04 / Pricing",
    title: "Clear prices. No surprises.",
    lead: "Starting prices for websites. Domain and hosting are billed at cost each year.",
    popular: "Most popular",
    cta: "Choose",
    packages: [
      {
        name: "Starter",
        price: "24,900",
        note: "One page site",
        features: ["1 page website (landing page)", "Mobile friendly", "WhatsApp and call buttons", "Google Map and Facebook link", "Delivered in 5 days"],
      },
      {
        name: "Business",
        price: "54,900",
        note: "Full business site",
        hot: true,
        features: ["Up to 6 pages", "Sinhala and English", "Gallery, price list, contact form", "Google Business Profile setup", "1 month free changes"],
      },
      {
        name: "Shop",
        price: "119,000",
        note: "Sell online",
        features: ["Online shop up to 100 products", "Cart, cash on delivery, bank transfer", "Card payment gateway setup", "Order list for the owner", "Staff training"],
      },
    ],
    extrasTitle: "More services",
    extras: [
      ["Flyer / social post design", "Rs. 3,500"],
      ["Social media pack (12 posts)", "Rs. 18,000 / mo"],
      ["Facebook page setup", "Rs. 9,500"],
      ["Facebook ad management", "Rs. 12,000 / mo"],
      ["Logo design", "Rs. 12,500"],
      ["Booking or ordering web app", "from Rs. 95,000"],
      ["Android app", "from Rs. 220,000"],
      ["Website care plan", "Rs. 4,500 / mo"],
    ],
    fine: "50% advance, 50% on handover. Facebook ad spend is paid by the client, separate from the management fee.",
  },
  why: {
    kicker: "05 / Why ByteLK",
    title: "Small pieces, built right.",
    body: "A byte is eight bits, the smallest building block of every website and app. Our logo is one byte: 01001011. We sweat the small details so the whole thing works for your business.",
    points: [
      { title: "Local first", body: "Sinhala and English, LKR prices, cash on delivery and WhatsApp built in." },
      { title: "Fast on any phone", body: "Pages load quickly even on mobile data, because most of your customers are on a phone." },
      { title: "Fixed prices", body: "You know the full price before we start. No hidden costs." },
      { title: "Real support", body: "Talk to the people who built your site, not a call centre." },
    ],
  },
  faq: {
    kicker: "06 / FAQ",
    title: "Questions people ask.",
    items: [
      {
        q: "How long does a website take?",
        a: "A Starter one page site takes about 5 days. A Business site takes about 2 weeks, and an online shop 3 to 4 weeks, depending on how fast we get your photos and text.",
      },
      {
        q: "Do I need to buy a domain and hosting?",
        a: "We set them up for you and bill them at cost. A .lk domain is about Rs. 4,000 to 6,000 a year and shared hosting about Rs. 6,000 to 15,000 a year.",
      },
      {
        q: "Can I change things on the site later?",
        a: "Yes. Business packages include one month of free changes. After that, the care plan covers small text and photo changes, backups and updates.",
      },
      {
        q: "How do I pay?",
        a: "50% advance to start and 50% on handover, by bank transfer or card.",
      },
      {
        q: "Can you make the site in Sinhala?",
        a: "Yes. Business and Shop sites can be in Sinhala and English, with proper Sinhala fonts that read well on phones.",
      },
    ],
  },
  contact: {
    kicker: "Let's build",
    title: "Ready to take your business online?",
    lead: "Send us a message on WhatsApp. Tell us what you sell and where you are, and we'll reply with a plan and a price.",
    whatsapp: "Chat on WhatsApp",
    email: "Email us",
    whatsappMessage: "Hi ByteLK, I'd like a quote for my business.",
  },
  footer: {
    tagline: "Websites, apps and ads for Sri Lankan business.",
    taglineSi: "ඔබේ ව්‍යාපාරය, අපි ඩිජිටල් කරලා දෙනවා",
    year: "2026",
    rights: "All rights reserved.",
    samples: "Projects shown in Work are samples with fictional businesses.",
  },
};

export type Dictionary = typeof en;
