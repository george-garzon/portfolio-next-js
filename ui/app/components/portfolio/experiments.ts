export const experiments = [
  {
    "slug": "cruise-boarding-pass",
    "title": "Cruise boarding pass",
    "description": "A responsive ticket that keeps its proportions as the layout changes.",
    "project": "Megaship",
    "framework": "React + CSS",
    "projectHref": "/work/megaship",
    "source": "app/components/cruise-ticket.tsx",
    "language": "tsx",
    "image": "/portfolio/experiments/cruise-boarding-pass.png"
  },
  {
    "slug": "blurred-text-reveal",
    "title": "Blurred text reveal",
    "description": "A word-by-word reveal that respects inline emphasis and reduced motion.",
    "project": "Wedding Services",
    "framework": "React + GSAP",
    "projectHref": "https://wedding.garzn.com/",
    "source": "src/components/animations/BlurText.tsx",
    "language": "tsx",
    "image": "/portfolio/experiments/blurred-text-reveal.png"
  },
  {
    "slug": "price-history-chart",
    "title": "Price history chart",
    "description": "A smooth price curve with a booked-price reference and a ringed endpoint.",
    "project": "Megaship Expo",
    "framework": "React Native + SVG",
    "projectHref": "/work/megaship/expo",
    "source": "src/components/price-chart.tsx",
    "language": "tsx",
    "image": "/portfolio/experiments/price-history-chart.png"
  },
  {
    "slug": "crawl-health-bars",
    "title": "Crawl health bars",
    "description": "Stacked daily counts with a shared, rounded scale for operational health.",
    "project": "Megaship Engine",
    "framework": "React + SVG",
    "projectHref": "/work/megaship/engine",
    "source": "frontend/lib/health.mjs",
    "language": "javascript",
    "image": "/portfolio/experiments/crawl-health-bars.png"
  },
  {
    "slug": "copy-for-ai",
    "title": "Copy for AI",
    "description": "Clipboard feedback with a selectable fallback when clipboard access fails.",
    "project": "Megaship Labs",
    "framework": "React",
    "projectHref": "https://labs.megaship.app/",
    "source": "components/docs-copy-button.tsx",
    "language": "tsx",
    "image": "/portfolio/experiments/copy-for-ai.png"
  },
  {
    "slug": "sliding-tabs",
    "title": "Sliding navigation tabs",
    "description": "A measured indicator follows the selected tab with a spring transition.",
    "project": "Homeport Travel",
    "framework": "React + Framer Motion",
    "projectHref": "/work/homeport-travel",
    "source": "src/components/ui/TabsScroll.tsx",
    "language": "tsx",
    "image": "/portfolio/experiments/sliding-tabs.png"
  }
] as const;
