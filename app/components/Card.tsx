import Link from "next/link";
import Image from "next/image";
import type { Project } from "../../lib/studies";
export function Shot({ p }: { p: Project }) {
  return p.image ? (
    <Image
      unoptimized
      src={p.image}
      className="shot"
      width={1280}
      height={800}
      alt={
        p.title +
        (p.slug === "booklens" ? " login screen" : " application interface")
      }
    />
  ) : null;
}
export function Links({ p }: { p: Project }) {
  return (
    <div className="actions">
      {p.demo && (
        <a href={p.demo}>
          {p.slug === "booklens" || p.slug === "roleyukti"
            ? "Demo (sign-in)"
            : "Live demo"}{" "}
          ↗
        </a>
      )}
      <a href={p.url}>GitHub ↗</a>
    </div>
  );
}
export default function Card({ p }: { p: Project }) {
  return (
    <article className="card">
      <Shot p={p} />
      <div>
        <small>
          {p.category} {p.language && " · " + p.language}
        </small>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <small>{p.stack.slice(0, 5).join(" · ")}</small>
        {p.slug && (
          <Link className="case" href={"/projects/" + p.slug}>
            View case study →
          </Link>
        )}
        <Links p={p} />
      </div>
    </article>
  );
}
