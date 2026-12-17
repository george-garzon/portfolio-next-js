// Each entry is backed by an inspected local repository and a source snapshot.
export const designConcepts = [
  {
    slug: "homeport-favorites",
    image: "/portfolio/experiments/homeport-favorites.png",
    title: "Cruise favorites",
    description: "Homeport’s heart toggle, with a pending state and success or failure feedback.",
    project: "Homeport Travel", projectHref: "/work/homeport-travel", framework: "React", repository: "homeport-nextjs-frontend",
    rationale: "FavoriteToggle is used in the catalog and cruise-page actions. FavoritesContext tracks pending requests per itinerary, updates the favorite list after a successful response, and shows a toast on success or failure.",
    tryIt: "Save the sample cruise, remove it, then enable the simulated failure and try again. The heart changes only after success.",
    adaptation: "The preview replaces authentication, API requests, and the toast provider with local state and a simulated response. The heart artwork and save/remove/pending behavior follow Homeport. The original flow has no undo action.",
    files: [{ path: "src/components/ui/FavoriteToggle.jsx", snapshot: "homeport-favorites", language: "jsx" }, { path: "src/context/FavoritesContext.jsx", snapshot: "homeport-favorites-context", language: "jsx" }],
  },
  {
    slug: "contravest-image-reveal",
    image: "/portfolio/experiments/contravest-image-reveal.png",
    title: "Angled image reveal",
    description: "ContraVest’s image mask opens from right to left, with its lower edge following slightly later.",
    project: "ContraVest", projectHref: "https://contravest.garzn.com/", framework: "React + GSAP", repository: "contravest",
    rationale: "ImageReveal animates two horizontal mask anchors independently. The lower edge starts 14% later and runs for 86% of the duration so both edges finish together. The component supports scroll triggering, scrubbing, and actual visibility inside translated tracks.",
    tryIt: "Replay the reveal and watch the slanted leading edge. Enable reduced motion in your system to see the image immediately.",
    adaptation: "This isolated preview uses the Web Animations API instead of GSAP and a replay button instead of ScrollTrigger. It retains the original polygon, timing offset, 1.4-second duration, and reduced-motion behavior. The courtyard image is copied from ContraVest’s public/hero directory.",
    files: [{ path: "app/components/ImageReveal.tsx", snapshot: "contravest-image-reveal", language: "tsx" }],
  },
  {
    slug: "homeport-booking",
    image: "/portfolio/experiments/homeport-booking.png",
    title: "Cruise booking flow",
    description: "Homeport’s booking concept: guest counters, step transitions, and cabin selection.",
    project: "Homeport Travel", projectHref: "/work/homeport-travel", framework: "React + Framer Motion", repository: "homeport-nextjs-frontend",
    rationale: "The existing book_new.js flow has five stages: Cabin guests, Select cabin, Passengers, Review, and Payment. Its first two stages combine guest counters and residence selection with available and unavailable cabin styles.",
    tryIt: "Adjust the guest counts, choose your state, then continue to cabin selection. Select Oceanview or Balcony and go back: your earlier choices remain in place.",
    adaptation: "This preview isolates the first two steps. It retains the source’s sample fares ($781 Oceanview and $891 Balcony), demonstration cabin photos, guest categories, state options, and sliding transition. Qualification and loyalty inputs, live inventory, passenger details, payment, and submission are omitted from this component study.",
    files: [{ path: "src/components/Book/book_new.js (first two steps; excerpts)", snapshot: "homeport-booking", language: "jsx" }],
  },
  {
    slug: "wedding-opening-envelope",
    image: "/portfolio/experiments/wedding-opening-envelope.png",
    title: "Opening envelope",
    description: "Wedding Services’ envelope turns over, opens its flap, and reveals an invitation.",
    project: "Wedding Services", projectHref: "https://wedding.garzn.com/", framework: "React + GSAP", repository: "wedding-services",
    rationale: "InvitationReveal choreographs a 4.1-second sequence: turn the envelope, open the flap, extract the stationery, then arrange the finished scene. Its original form stays inert until the reveal completes, with a skip control for immediate access.",
    tryIt: "Open the envelope, skip to the invitation, or replay it. With reduced motion enabled, opening goes straight to the finished card.",
    adaptation: "The preview reuses the repository’s three envelope image layers and timeline landmarks. Framer Motion and button playback replace GSAP and pinned scrolling. A compact vertical arrangement replaces the final side-by-side layout; an invitation card replaces the full inquiry form. The envelope resets for replay without submitting data.",
    files: [{ path: "src/components/scenes/InvitationReveal.tsx", snapshot: "wedding-opening-envelope", language: "tsx" }, { path: "src/components/scenes/invitation-reveal.module.css", snapshot: "wedding-opening-envelope-css", language: "css" }],
  },
] as const;

export type DesignConceptSlug = typeof designConcepts[number]["slug"];
