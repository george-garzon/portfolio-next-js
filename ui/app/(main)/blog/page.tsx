import type { Metadata } from "next";
import { getPosts } from "@/lib/posts";
import { WritingList } from "@/app/components/portfolio/portfolio";

export const metadata: Metadata = { title: "Writing · George Garzon", description: "Notes on building software, learning AI, and the process along the way." };

export default function BlogPage() {
  return <div className="arrive"><header className="pf-page-heading"><h1>Writing</h1><p>Notes on building software and what I learn along the way.</p></header><WritingList posts={getPosts().map(({ slug, title, date }) => ({ slug, title, date }))} all /></div>;
}
