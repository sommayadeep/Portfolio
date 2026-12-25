import { FaGithub } from "react-icons/fa";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
export function Links({
  p,
  compact = false,
  showCase = false,
}: {
  p: Project;
  compact?: boolean;
  showCase?: boolean;
}) {
  const signIn = p.slug === "booklens" || p.slug === "roleyukti";
  return (
    <div className={compact ? "repository-actions" : "actions project-actions"}>
      {p.demo && (
        <a className="button primary" href={p.demo}>
          {signIn ? "Demo (sign-in)" : "Live Demo"}
          <ArrowUpRight size={15} />
        </a>
      )}
      <a
        className="button"
        href={p.url}
        target={compact ? "_blank" : undefined}
        rel="noreferrer"
      >
        <FaGithub />
        {compact ? "GitHub Source" : "Source Code"}
      </a>
      {showCase && p.slug && (
        <Link className="button soft" href={"/projects/" + p.slug}>
          Case Study <ArrowRight size={15} />
        </Link>
      )}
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
      </div>
      <Links p={p} showCase />
    </article>
  );
}
