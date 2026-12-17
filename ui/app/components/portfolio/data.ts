export type Post = { slug: string; title: string; date: string };
export const email = "george.garzon@outlook.com";
export const jobs = [
  {
    name: "George E. Garzon, LLC",
    image: "/portfolio/marks/george-garzon.png",
    dates: "Present",
    role: "Independent Developer",
    href: "https://github.com/george-garzon",
    description:
      "Building web, mobile, and AI products through my independent software company, including Megaship, open-source tools, and client projects.",
  },
  {
    name: "Olympia Pharmacy",
    image: "/olympiapharma_logo.jpg",
    dates: "2025 – Mar 2026",
    role: "Senior Full Stack Developer",
    href: "https://www.olympiapharmacy.com/",
    description:
      "Modernized an established ordering platform with a component-driven frontend, faster database queries, and dependable integrations for pharmacy operations.",
  },
  {
    name: "Olympia Pharmacy",
    image: "/olympiapharma_logo.jpg",
    dates: "2024 – 2025",
    role: "Quality Assurance Developer",
    href: "https://www.olympiapharmacy.com/",
    description:
      "Created testing tools and operational improvements for prescription printing, order tracking, onboarding, and API reliability.",
  },
  {
    name: "Electric Supply, Inc.",
    image: "/esi.jpg",
    dates: "2020 – 2024",
    role: "Ecommerce Developer",
    description:
      "Built responsive storefront experiences and improved product information and marketing workflows alongside sales and operations teams.",
  },
];
export type Project = { name: string; description: string; href: string; image?: string; icon?: string; parent?: string; symbol?: string; kind: string };
export const projects: Project[] = [
  { name: "Megaship", description: "Cruise price tracking that helps travelers claim money back after booking.", href: "https://megaship.app/", image: "/portfolio/projects/megaship.png", icon: "/portfolio/marks/megaship.png", symbol: "🚀", kind: "Web platform" },
  {
    name: "Homeport Travel",
    icon: "/portfolio/marks/homeport.png",
    description: "Cruise discovery, booking tools, and travel stories.",
    href: "https://www.homeporttravel.com/",
    image: "/homeportblog.gif",
    kind: "Travel platform",
  },
  {
    name: "Burn Camp",
    icon: "/portfolio/marks/burn-camp.png",
    description: "A little friendly competition for your daily movement.",
    href: "/apps/burn-camp/landing",
    symbol: "🔥",
    kind: "iOS app",
  },
  // {
  //   name: "Contravest",
  //   icon: "/portfolio/marks/contravest.png",
  //   description: "An immersive way to discover your next apartment.",
  //   href: "https://contravest.garzn.com/",
  //   image: "/apartment-complex.png",
  //   kind: "Web experience",
  // },
  { name: "Aero", description: "An open-source design framework for building Flutter applications.", href: "https://github.com/george-garzon/aero", icon: "/portfolio/marks/aero.png", kind: "Flutter" },
  {
    name: "Ship Tracker",
    icon: "/portfolio/marks/ship-tracker.png",
    symbol: "🚢",
    description: "Explore Royal Caribbean ships on an interactive map.",
    href: "/projects",
    image: "/shiptrackergif.gif",
    kind: "Maps & data",
  },
  {
    name: "Ask Me Anything",
    icon: "/portfolio/marks/ask-me-anything.png",
    symbol: "💬",
    description: "An AI chatbot that answers questions about my experience, grounded in my resume.",
    href: "https://github.com/george-garzon/george-garzon-ama",
    kind: "AI chatbot",
  },
  {
    name: "InstaDL",
    icon: "/portfolio/marks/instadl.png",
    description: "Keep the content you want to come back to.",
    href: "/apps/instadl/landing",
    symbol: "📥",
    kind: "Mobile app",
  },
  // {
  //   name: "Practella",
  //   symbol: "🩺",
  //   description: "A connected workspace for growing chiropractic practices.",
  //   href: "https://practella.com",
  //   image: "/practella.png",
  //   kind: "Web platform",
  // },
  // {
  //   name: "DrScriptPortal",
  //   symbol: "💊",
  //   description: "A refreshed ordering experience for pharmacy teams.",
  //   href: "/projects",
  //   image: "/drscript.png",
  //   kind: "Healthcare",
  // },
  { name: "Alyra", description: "A wedding planning and celebrations experience.", href: "https://wedding.garzn.com/", image: "/portfolio/projects/wedding-services.png", icon: "/portfolio/marks/alyra.png", symbol: "💍", kind: "Web experience" },
  { name: "Megaship Labs", parent: "Megaship", description: "Cruise sailings, prices, and itineraries through one API.", href: "https://labs.megaship.app/", image: "/portfolio/projects/megaship-labs.png", icon: "/portfolio/marks/megaship-labs.png", symbol: "🔬", kind: "Developer platform" },
  { name: "Megaship Engine", parent: "Megaship", description: "The data and API engine behind the Megaship platform.", href: "/work/megaship-engine", icon: "/portfolio/marks/megaship.png", symbol: "⚙️", kind: "Backend" },
  { name: "Scraper Admin Dashboard", parent: "Megaship", description: "A workspace for monitoring scrapers and managing collected cruise data.", href: "/work/scraper-admin-dashboard", icon: "/portfolio/marks/megaship.png", symbol: "📊", kind: "Internal tools" },
  { name: "Megaship Expo App", parent: "Megaship", description: "Cruise price tracking on iOS, built with React Native and Expo.", href: "https://apps.apple.com/us/app/megaship/id6847288254", icon: "/portfolio/marks/megaship-expo.png", image: "/portfolio/projects/megaship-expo.webp", symbol: "🚀", kind: "Mobile app" },
];
