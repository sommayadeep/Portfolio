import test from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { allowed } from "../lib/auth";
import { POST } from "../app/api/contact/route";
import { sync } from "../lib/github";
test("Postgres migration, RLS, atomic deduplication and persisted throttling", async () => {
  const db = new PGlite();
  await db.exec(
    "create role anon;create role authenticated;create role service_role bypassrls;" +
      readFileSync("supabase/migrations/001_portfolio.sql", "utf8"),
  );
  await db.exec("set role service_role");
  for (let i = 0; i < 6; i++)
    assert.equal(
      (await db.query<{ ok: boolean }>("select admit('ip') as ok")).rows[0].ok,
      i < 5,
    );
  for (let i = 0; i < 2; i++)
    assert.equal(
      Boolean(
        (await db.query<{ id: string }>("select receive('{}','same') as id"))
          .rows[0].id,
      ),
      !i,
    );
  assert.deepEqual(
    (await db.query("select state from notification_logs")).rows,
    [{ state: "pending" }],
  );
  for (const role of ["anon", "authenticated"]) {
    await db.exec("set role " + role);
    await assert.rejects(db.query("select * from recruiter_enquiries"));
    await assert.rejects(db.query("select receive('{}','bad')"));
  }
  await db.close();
});
test("confirmed administrator only", () => {
  process.env.ADMIN_EMAIL = "admin@example.org";
  assert.ok(
    allowed({ email: "admin@example.org", email_confirmed_at: "today" }),
  );
  assert.ok(
    !allowed({ email: "other@example.org", email_confirmed_at: "today" }) &&
      !allowed({ email: "admin@example.org" }) &&
      !allowed(null),
  );
});
test("public repository pagination, filtering, refresh and 429 fallback", async (t) => {
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  let calls = 0,
    latest = "Old",
    fail = false;
  const row = {
    owner: { login: "sommayadeep" },
    visibility: "public",
    private: false,
    name: "Portfolio",
    size: 1,
  };
  t.mock.method(globalThis, "fetch", async (url: string) => {
    calls++;
    if (fail) return Response.json({}, { status: 429 });
    if (url.endsWith("page=2"))
      return Response.json([{ ...row, name: latest }]);
    return Response.json(
      [
        row,
        ...[
          { private: true },
          { visibility: "internal" },
          { fork: true },
          { archived: true },
          { size: 0 },
          { topics: ["portfolio-hidden"] },
          { name: "sommayadeep" },
        ].map((x, i) => ({ ...row, name: "bad" + i, ...x })),
        ...Array(92).fill(row),
      ],
      { headers: { link: '<next>; rel="next"' } },
    );
  });
  assert.deepEqual(
    (await sync()).projects.map((p) => p.repo),
    ["Portfolio", "Old"],
  );
  await sync();
  assert.equal(calls, 2);
  latest = "New";
  t.mock.method(Date, "now", () => new Date().getTime() + 910000);
  assert.equal((await sync()).projects[1].repo, "New");
  fail = true;
  const fallback = await sync(true);
  assert.ok(fallback.failed);
  assert.equal(fallback.projects[1].repo, "New");
});
test("contact checks CAPTCHA and persists before Resend, including failures", async (t) => {
  Object.assign(process.env, {
    NEXT_PUBLIC_SUPABASE_URL: "https://db.invalid",
    SUPABASE_SERVICE_ROLE_KEY: "stub",
    TURNSTILE_SECRET_KEY: "stub",
    RESEND_API_KEY: "stub",
  });
  let verify = false,
    admit = true,
    duplicate = false,
    email = true;
  const trace: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const path = new URL(url).pathname.split("/").pop()!;
    trace.push(path);
    if (path === "admit") return Response.json(admit);
    if (path === "siteverify")
      return Response.json({
        success: verify,
        hostname: "localhost",
        action: "contact",
      });
    if (path === "receive") return Response.json(duplicate ? null : "id");
    if (path === "emails") {
      assert.equal(JSON.parse(String(init.body)).reply_to, "test@example.org");
      return Response.json({ id: "mock" }, { status: email ? 200 : 500 });
    }
    if (path === "notification_logs")
      trace.push(JSON.parse(String(init.body)).state);
    return Response.json([]);
  });
  const send = (extra = {}) =>
    POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Example",
          email: "test@example.org",
          job: "Developer",
          company: "Company",
          opportunity: "Internship",
          message: "Testing the form",
          token: "test",
          ...extra,
        }),
      }),
    );
  for (const data of [
    { token: "" },
    { email: "invalid" },
    { website: "bot" },
    { posting: "javascript:alert(1)" },
  ])
    assert.equal((await send(data)).status, 400);
  assert.equal((await send()).status, 403);
  verify = true;
  for (email of [true, false]) {
    assert.equal((await send()).status, 201);
    assert.deepEqual(trace.slice(-4), [
      "receive",
      "emails",
      "notification_logs",
      email ? "accepted" : "failed",
    ]);
  }
  duplicate = true;
  assert.equal((await send()).status, 409);
  admit = false;
  assert.equal((await send()).status, 429);
});
