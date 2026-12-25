import { cache } from "react";
import { database } from "./db";
import { studies, curated, type Project } from "./studies";
type Repo = {
  name: string;
  owner: { login: string };
  visibility: string;
  private: boolean;
  archived: boolean;
  fork: boolean;
  size: number;
  topics: string[];
  language: string;
  description: string;
  updated_at: string;
  stargazers_count: number;
};
export function eligible(r: Repo, user: string) {
  return (
    r.private === false &&
    r.visibility === "public" &&
    r.owner.login.toLowerCase() === user.toLowerCase() &&
    !r.archived &&
    !r.fork &&
    r.size > 0 &&
    r.name.toLowerCase() !== user.toLowerCase() &&
    !r.topics?.includes("portfolio-hidden") &&
    /^[\w.-]+$/.test(r.name)
  );
}
export async function discover(
  user = process.env.GITHUB_USERNAME?.trim() || "sommayadeep",
  token = process.env.GITHUB_TOKEN?.trim(),
) {
  const list = new Map<string, Project>();
  for (let page = 1; ; page++) {
    const response = await fetch(
      "https://api.github.com/users/" +
        encodeURIComponent(user) +
        "/repos?type=owner&sort=updated&per_page=100&page=" +
        page,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(9000),
        headers: {
          Accept: "application/vnd.github+json",
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
      },
    );
    if (!response.ok) throw Error("GitHub HTTP " + response.status);
    const rows: Repo[] = await response.json();
    for (const r of rows.filter((r) => eligible(r, user))) {
      const study = studies.find((s) => s.repo === r.name);
      const tags = r.topics || [],
        text = [r.name, ...tags, r.description].join(" ").toLowerCase();
      const category = /prediction|study|research/.test(text)
        ? "Research"
        : /algo|dsa/.test(text)
          ? "DSA"
          : /blockchain|solidity/.test(text)
            ? "Blockchain"
            : /ai\b|learning|llm/.test(text)
              ? "AI/ML"
              : /tool|cli\b/.test(text)
                ? "Developer tools"
                : /full.stack|website|react/.test(text)
                  ? "Full-stack"
                  : /backend|api/.test(text)
                    ? "Backend"
                    : "Academic";
      list.set(r.name, {
        ...(study
          ? curated(study)
          : {
              repo: r.name,
              title: r.name.replace(/[-_]+/g, " ").trim(),
              description: r.description?.slice(0, 230) || "",
              category,
              stack: tags,
              featured: false,
              hidden: false,
              slug: "",
              image: "",
              demo: "",
            }),
        language: r.language || "",
        updated: r.updated_at,
        stars: r.stargazers_count,
        url: "https://github.com/" + user + "/" + r.name,
      });
    }
    if (
      rows.length < 100 ||
      !response.headers.get("link")?.includes('rel="next"')
    )
      break;
  }
  return [...list.values()];
}
type Snapshot = { rows: Project[]; at: string };
let last: Snapshot | undefined,
  retry = 0;
export async function sync(force = false) {
  let overrides: Record<string, Partial<Project>> = {};
  try {
    const db = database();
    const { data, error } = await db
      .from("project_overrides")
      .select("name,data");
    if (!error)
      overrides = Object.fromEntries(data.map((x) => [x.name, x.data]));
    if (!last) {
      const { data } = await db
        .from("github_sync_logs")
        .select("snapshot")
        .not("snapshot", "is", null)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      last = data?.snapshot ?? undefined;
    }
  } catch {}
  if (
    force ||
    (Date.now() > retry && (!last || Date.now() - Date.parse(last.at) > 900000))
  ) {
    try {
      last = { rows: await discover(), at: new Date().toISOString() };
      retry = 0;
    } catch {
      retry = Date.now() + 60000;
    }
    try {
      const db = database();
      await db
        .from("github_sync_logs")
        .insert(retry ? { failure: "GitHub unavailable" } : { snapshot: last });
      if (!retry)
        await db
          .from("github_sync_logs")
          .delete()
          .lt("created_at", new Date(Date.now() - 86400000).toISOString());
    } catch {}
  }
  const all = (last?.rows ?? studies.map(curated)).map((p) => ({
    ...p,
    ...overrides[p.repo],
  }));
  return {
    all,
    projects: all.filter((p) => !p.hidden),
    at: last?.at,
    failed: !!retry,
  };
}
export const catalog = cache(async () => {
  const { projects, at, failed } = await sync();
  return { projects, at, failed };
});
