"use client";
import { useState } from "react";
import type { Project } from "../../lib/studies";
import RepositoryCard from "./RepositoryCard";
const initial = {
  q: "",
  category: "",
  language: "",
  stack: "",
  demo: false,
  featured: false,
  sort: "Recent",
};
export default function Directory({ rows }: { rows: Project[] }) {
  const [f, set] = useState(initial);
  const results = rows
    .filter(
      (p) =>
        (p.title + " " + p.repo + " " + p.description)
          .toLowerCase()
          .includes(f.q.trim().toLowerCase()) &&
        (!f.category || p.category === f.category) &&
        (!f.language || p.language === f.language) &&
        (!f.stack || p.stack.includes(f.stack)) &&
        (!f.demo || p.demo) &&
        (!f.featured || p.featured),
    )
    .sort((a, b) =>
      f.sort === "Stars"
        ? b.stars - a.stars
        : b.updated.localeCompare(a.updated),
    );
  return (
    <>
      <div className="filters">
        <label>
          Search
          <input
            type="search"
            value={f.q}
            onChange={(e) => set({ ...f, q: e.target.value })}
          />
        </label>
        {(["category", "language", "stack", "sort"] as const).map((k) => (
          <label key={k}>
            {k === "stack" ? "Technology" : k}
            <select
              value={f[k]}
              onChange={(e) => set({ ...f, [k]: e.target.value })}
            >
              {k !== "sort" && <option value="">All</option>}
              {(k === "sort"
                ? ["Recent", "Stars"]
                : [...new Set(rows.flatMap((p) => p[k]).filter(Boolean))].sort()
              ).map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ))}
        {(["demo", "featured"] as const).map((k) => (
          <label key={k}>
            <input
              type="checkbox"
              checked={f[k]}
              onChange={(e) => set({ ...f, [k]: e.target.checked })}
            />
            {k === "demo" ? "Live demo" : "Featured"}
          </label>
        ))}
        <button onClick={() => set(initial)}>Clear filters</button>
      </div>
      <p role="status">
        {results.length
          ? results.length + " projects"
          : "No matches. Try clearing filters."}
      </p>
      <div className="grid repository-grid">
        {results.map((p) => (
          <RepositoryCard project={p} key={p.repo} />
        ))}
      </div>
    </>
  );
}
