import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/posts";
import { ArticleContent } from "@/app/components/portfolio/article";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return getPosts().map(post => ({ slug: post.slug })); }
export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  return post ? { title: `${post.title} · George Garzon`, description: post.excerpt } : {};
}
export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const date = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(post.date));
  return <article className="arrive">
    <Link href="/blog" className="pf-back">← Writing</Link>
    <header className="pf-article-header"><div className="pf-article-meta"><time dateTime={post.date}>{date}</time><span>{Math.max(1, Math.ceil(post.content.split(/\s+/).length / 220))} min read</span></div><h1>{post.title}</h1><p>{post.excerpt}</p></header>
    <ArticleContent content={post.content} />
  </article>;
}
