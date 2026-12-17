import Portfolio from "@/app/components/portfolio/portfolio";
import { getPosts } from "@/lib/posts";

export default function Home() {
  return (
    <Portfolio
      posts={getPosts().map(({ slug, title, date }) => ({ slug, title, date }))}
    />
  );
}
