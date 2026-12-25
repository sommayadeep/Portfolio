import { createServer } from "node:http";
const user = {
  id: crypto.randomUUID(),
  email: "admin@example.org",
  email_confirmed_at: new Date().toISOString(),
  app_metadata: {},
  user_metadata: {},
  aud: "authenticated",
};
const entry = {
  id: crypto.randomUUID(),
  status: "New",
  payload: {
    company: "Fixture Labs",
    opportunity: "Internship",
    email: "recruiter@example.org",
    job: "Engineer",
  },
  notification_logs: [{ state: "accepted" }],
};
const tables = {
  recruiter_enquiries: [entry],
  project_overrides: [],
  site_settings: [],
  resume_versions: [],
  github_sync_logs: [],
};
createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const reply = (value, status = 200) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(value));
  };
  let raw = "";
  for await (const chunk of req) raw += chunk;
  if (path.endsWith("/token"))
    return reply({
      user,
      access_token: "fixture",
      refresh_token: "fixture",
      expires_in: 3600,
      token_type: "bearer",
    });
  if (path.endsWith("/user")) return reply(user);
  if (path.endsWith("/logout")) return reply({});
  const table = path.split("/").pop();
  if (!tables[table]) return reply({}, 404);
  if (req.method === "POST") tables[table] = [JSON.parse(raw)];
  if (req.method === "PATCH") Object.assign(entry, JSON.parse(raw));
  reply(tables[table]);
}).listen(3188, "127.0.0.1");
