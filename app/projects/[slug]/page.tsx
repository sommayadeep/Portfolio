import { notFound } from "next/navigation";
import Link from "next/link";
import { catalog } from "../../../lib/github";
import { studies } from "../../../lib/studies";
import { base, seo } from "../../../lib/seo";
import { Links, Shot } from "../../components/Card";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
async function lookup({ params }: Props) {
  const { slug } = await params,
    s = studies.find((x) => x.slug === slug),
    p = (await catalog()).projects.find((x) => x.slug === slug);
  if (!s || !p) notFound();
  return { s, p };
}
export async function generateMetadata(props: Props) {
  const { s, p } = await lookup(props);
  return seo(
    "/projects/" + s.slug,
    p.title + " | Sommayadeep Saha",
    p.description,
    p.image || undefined,
  );
}
export default async function Study(props: Props) {
  const { s, p } = await lookup(props);
  return (
    <article className="reading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareSourceCode",
            name: p.title,
            codeRepository: p.url,
            url: base + "/projects/" + s.slug,
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <Link href="/projects">← All projects</Link>
      <h1>{p.title}</h1>
      <p>
        {p.category} · {p.stack.join(" · ")}
      </p>
      <Links p={p} />
      <Shot p={p} />
      <h2>The problem</h2>
      <p>{s.problem}</p>
      <h2>What I built</h2>
      <p>{p.description}</p>
      <p>{s.detail}</p>
      <h2>Architecture</h2>
      <ol className="flow">
        {s.flow.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ol>
      <h2>Design decisions</h2>
      <p>{s.decision}</p>
      <h2>Validation and limitations</h2>
      <p>{s.test}</p>
      <a href={p.url + "/blob/HEAD/" + s.proof}>Inspect implementation ↗</a>
      <h2>Next experiment</h2>
      <p>{s.next}</p>
    </article>
  );
}
