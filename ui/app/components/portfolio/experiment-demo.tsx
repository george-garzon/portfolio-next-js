"use client";

import dynamic from "next/dynamic";
const DynamicInputLabel = dynamic(() => import("./crafts/dynamic-input-label").then(m => m.DynamicInputLabelDemo));
const QuickReaction = dynamic(() => import("./crafts/quick-reaction").then(m => m.QuickReactionDemo));
const Carousel = dynamic(() => import("./crafts/carousel").then(m => m.CarouselDemo));
const Filters = dynamic(() => import("./crafts/filters").then(m => m.FiltersDemo));
const Waitlist = dynamic(() => import("./crafts/waitlist").then(m => m.WaitlistDemo));
const Order = dynamic(() => import("./crafts/order").then(m => m.OrderDemo));
const Folder = dynamic(() => import("./crafts/folder").then(m => m.FolderDemo));
const demos = { "dynamic-input-label": DynamicInputLabel, "quick-reaction": QuickReaction, carousel: Carousel, filters: Filters, waitlist: Waitlist, order: Order, folder: Folder };

export default function ExperimentDemo({ slug }: { slug: keyof typeof demos }) {
  const Demo = demos[slug];
  return <Demo />;
}
