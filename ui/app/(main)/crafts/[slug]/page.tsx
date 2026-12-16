import Link from "next/link";
import { notFound } from "next/navigation";
import { experiments } from "@/app/components/portfolio/experiments";
import RepoDemo from "@/app/components/portfolio/repo-demos";
import { ArticleContent } from "@/app/components/portfolio/article";
import { experimentSource, experimentStyling, conceptSources } from "@/lib/experiment-source";
import { referenceStudies } from "@/app/components/portfolio/reference-studies";
import ExperimentDemo from "@/app/components/portfolio/experiment-demo";
import { designConcepts } from "@/app/components/portfolio/design-concepts";
import ConceptDemo from "@/app/components/portfolio/concept-demos";
import conceptStyles from "@/app/components/portfolio/concepts.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return [...experiments, ...referenceStudies, ...designConcepts].map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const experiment = [...experiments, ...referenceStudies, ...designConcepts].find(item => item.slug === slug);
  return experiment ? { title: `${experiment.title} · Interface studies`, description: experiment.description } : {};
}
export default async function CraftPage({ params }: Props) {
  const { slug } = await params;
  const concept = designConcepts.find(item => item.slug === slug);
  if (concept) return <article className="arrive"><Link href="/crafts" className="pf-back">← Experiments</Link>
    <header className="pf-article-header"><div className="pf-article-meta"><span>Repository study</span></div><h1>{concept.title}</h1><p>{concept.description}</p></header>
    <div className="study-source-meta"><Link href={concept.projectHref}>{concept.project}</Link><span>{concept.framework}</span></div>
    <ConceptDemo slug={concept.slug}/>
    <div className={conceptStyles.notes}>
      <section><h2>From the application</h2><p>{concept.rationale}</p></section>
      <section><h2>Try it</h2><p>{concept.tryIt}</p></section>
      <section><h2>Browser adaptation</h2><p>{concept.adaptation}</p></section>
    </div>
    <details className={conceptStyles.sourceDetails}><summary>View original repository source</summary><ArticleContent content={conceptSources(concept.slug)}/></details>
    <nav className="pf-related" aria-label="More repository studies">{designConcepts.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/crafts/${item.slug}`}>{item.title}<span>Try study →</span></Link>)}</nav>
  </article>;
  const experiment = [...experiments, ...referenceStudies].find(item => item.slug === slug);
  if (!experiment) notFound();
  return <article className="arrive"><Link href="/crafts" className="pf-back">← Experiments</Link>
    <header className="pf-article-header"><div className="pf-article-meta"><span>{"project" in experiment ? "Component study" : "Interface study"}</span></div><h1>{experiment.title}</h1><p>{experiment.description}</p></header>
    {"project" in experiment ? <>
      <div className="study-source-meta"><Link href={experiment.projectHref}>{experiment.project}</Link><span>{experiment.framework}</span></div>
      <RepoDemo slug={experiment.slug}/>
      <ArticleContent content={`## Where it was used

This component comes from ${experiment.project}: \`${experiment.source}\`. The preview isolates the visual behavior using local sample data. Native or project-specific integrations are adapted for this browser demo.

## Sample code

The following is the source example used in that repository. Project-relative imports are retained to show the original context.

\`\`\`${experiment.language}
${experimentSource(experiment.slug)}
\`\`\`

${experimentStyling(experiment.slug)}

## Implementation notes

This is a record of how I built the component in its original app. The source is shown for reference and adaptation; it is not distributed as an installable component package.`}/>
    </> : <ExperimentDemo slug={experiment.slug} />}
    {!("project" in experiment) && <p className="pf-attribution">Adapted from <a href={`https://chroxify.com/crafts/${experiment.slug}`} target="_blank" rel="noreferrer">Christo Todorov’s interface studies</a>.</p>}
  </article>;
}
