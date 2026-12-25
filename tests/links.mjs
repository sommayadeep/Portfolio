import assert from "node:assert/strict";
const origin = "http://localhost:3126";
const { repositories, failed } = await (
  await fetch(origin + "/api/github")
).json();
assert.equal(failed, false);
const links = new Set(repositories.map((p) => p.url));
for (const route of [
  "/",
  "/research",
  "/projects",
  "/contact",
  ...repositories.filter((p) => p.slug).map((p) => "/projects/" + p.slug),
]) {
  const html = await (await fetch(origin + route)).text();
  for (const [, url] of html.matchAll(/<a [^>]*href="(https:[^"]+)"/g))
    if (!url.includes("linkedin.com")) links.add(url);
}
const list = [...links];
for (let i = 0; i < list.length; i += 3)
  await Promise.all(
    list.slice(i, i + 3).map(async (url) => {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
      await r.body?.cancel();
      if (!r.ok) {
        console.error(url, r.status);
        process.exitCode = 1;
      }
    }),
  );
console.log(list.length + " distinct project and evidence links checked");
