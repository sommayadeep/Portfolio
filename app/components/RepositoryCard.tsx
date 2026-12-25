import { Links } from "./Card";
import { FolderGit2, Star } from "lucide-react";
import type { Project } from "../../lib/studies";
const languageColor = (language: string) =>
  (
    ({
      TypeScript: "#3178c6",
      JavaScript: "#f1e05a",
      Python: "#3572a5",
      Java: "#b07219",
      C: "#555",
      "C++": "#f34b7d",
      Solidity: "#7b8fa1",
    }) as Record<string, string>
  )[language] || "#64748b";
export default function RepositoryCard({ project: p }: { project: Project }) {
  return (
    <article className="repository-card">
      <div className="repository-top">
        <FolderGit2 size={18} />
        <span>
          <Star size={13} /> {p.stars}
        </span>
      </div>
      <h3 title={p.title || p.repo}>{p.title || p.repo}</h3>
      <p>
        {p.description?.trim() ||
          "Public engineering repository by Sommayadeep Saha."}
      </p>
      <div className="repository-meta">
        <span>
          <i style={{ backgroundColor: languageColor(p.language) }} />{" "}
          {p.language || p.category}
        </span>
      </div>
      <Links p={p} compact showCase />
    </article>
  );
}
