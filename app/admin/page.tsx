import { auth, requireAdmin } from "../../lib/auth";
import { database, publicSettings } from "../../lib/db";
import { sync } from "../../lib/github";
import { categories } from "../../lib/studies";
import { redirect } from "next/navigation";
import { z } from "zod";
import { PDFDocument } from "pdf-lib";
export const metadata = { robots: { index: false } };
const statuses = [
  "New",
  "Reviewed",
  "Replied",
  "Interview scheduled",
  "Closed",
];
const url = z.union([
  z.literal(""),
  z
    .url({ protocol: /^https$/ })
    .refine(
      (x) => URL.canParse(x) && new URL(x).hostname !== "trustora.vercel.app",
    ),
]);
async function save(f: FormData) {
  "use server";
  await requireAdmin();
  const db = database(),
    values = Object.fromEntries(f),
    updated_at = new Date().toISOString();
  switch (f.get("task")) {
    case "logout":
      await (await auth()).signOut();
      redirect("/");
    case "sync":
      await sync(true);
      break;
    case "profile": {
      const data = z
        .object({
          availability: z.string().max(100),
          cgpa: z.coerce.number().min(0).max(10),
          bio: z.string().max(800),
        })
        .parse(values);
      await db
        .from("site_settings")
        .upsert({ id: 1, data, updated_at })
        .throwOnError();
      break;
    }
    case "resume": {
      const file = f.get("pdf") as File;
      if (!file.size || file.size > 2000000) throw Error("PDF required");
      const bytes = Buffer.from(await file.arrayBuffer());
      if (
        !bytes.toString("ascii", 0, 5).startsWith("%PDF-") ||
        !(await PDFDocument.load(bytes)).getPageCount()
      )
        throw Error("Invalid PDF");
      await db
        .from("resume_versions")
        .insert({ pdf: bytes.toString("base64") })
        .throwOnError();
      break;
    }
    case "review":
      await db
        .from("recruiter_enquiries")
        .update({
          seen: f.has("seen"),
          status: z.enum(statuses).parse(values.status),
        })
        .eq("id", z.uuid().parse(values.id))
        .throwOnError();
      break;
    case "project": {
      const data = z
        .object({
          title: z.string().min(1).max(120),
          description: z.string().max(500),
          demo: url,
          image: z.union([url, z.string().regex(/^\/[\w-]+\.webp$/)]),
          category: z.enum(categories),
        })
        .parse(values);
      await db
        .from("project_overrides")
        .upsert({
          name: z
            .string()
            .regex(/^[\w.-]+$/)
            .parse(values.repo),
          data: {
            ...data,
            featured: f.has("featured"),
            hidden: f.has("hidden"),
          },
          updated_at,
        })
        .throwOnError();
      break;
    }
  }
  redirect("/admin");
}
export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  await requireAdmin();
  const { q = "", status } = await searchParams,
    settings = await publicSettings(),
    { all, at, failed } = await sync();
  const { data, error } = await database()
    .from("recruiter_enquiries")
    .select("*,notification_logs(state)")
    .order("created_at", { ascending: false });
  return (
    <section>
      <h1>Administration</h1>
      <form action={save}>
        <button name="task" value="logout">
          Sign out
        </button>
      </form>
      <h2>Enquiries</h2>
      {error && <p>Storage unavailable. Check the migration.</p>}
      <form>
        <label>
          Search
          <input name="q" defaultValue={q} />
        </label>
        <label>
          Status
          <select name="status" defaultValue={status}>
            <option value="">All</option>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <button>Filter</button>
      </form>
      {data
        ?.filter(
          (r) =>
            (!status || status === r.status) &&
            JSON.stringify(r.payload).toLowerCase().includes(q.toLowerCase()),
        )
        .map((r) => (
          <details key={r.id}>
            <summary>
              {r.seen ? "" : "Unread · "}
              {r.payload.company} · {r.payload.job} · {r.status} ·{" "}
              {r.created_at}
            </summary>
            <p>Email notification {r.notification_logs[0]?.state}</p>
            {Object.entries(r.payload).map(([k, v]) => (
              <p key={k}>
                {k} — {String(v)}
              </p>
            ))}
            <a href={"mailto:" + encodeURIComponent(r.payload.email)}>Reply</a>
            <form action={save}>
              <input type="hidden" name="id" value={r.id} />
              <label>
                Read
                <input type="checkbox" name="seen" defaultChecked={r.seen} />
              </label>
              <label>
                Status
                <select name="status" defaultValue={r.status}>
                  {statuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <button name="task" value="review">
                Save
              </button>
            </form>
          </details>
        ))}
      <h2>Profile</h2>
      <form action={save}>
        {["availability", "cgpa", "bio"].map((k) => (
          <label key={k}>
            {k}
            <textarea
              name={k}
              defaultValue={settings[k] ?? (k === "cgpa" ? 8.8 : "")}
            />
          </label>
        ))}
        <button name="task" value="profile">
          Update profile
        </button>
      </form>
      <form action={save}>
        <label>
          Résumé PDF up to 2 MB
          <input type="file" name="pdf" accept="application/pdf" required />
        </label>
        <button name="task" value="resume">
          Replace résumé
        </button>
      </form>
      <h2>Projects</h2>
      {at} {failed && "Refresh failed"}
      <form action={save}>
        <button name="task" value="sync">
          Refresh GitHub
        </button>
      </form>
      {all.map((p) => (
        <details key={p.repo}>
          <summary>{p.repo}</summary>
          <form action={save}>
            <input type="hidden" name="repo" value={p.repo} />
            {(["title", "description", "image", "demo"] as const).map((k) => (
              <label key={k}>
                {k}
                <textarea name={k} defaultValue={p[k]} />
              </label>
            ))}
            <label>
              Category
              <select name="category" defaultValue={p.category}>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            {(["featured", "hidden"] as const).map((k) => (
              <label key={k}>
                {k}
                <input type="checkbox" name={k} defaultChecked={p[k]} />
              </label>
            ))}
            <button name="task" value="project">
              Save project
            </button>
          </form>
        </details>
      ))}
    </section>
  );
}
