import { catalog } from "../../../lib/github";
export const dynamic = "force-dynamic";
export async function GET() {
  const { projects, at, failed } = await catalog();
  return Response.json(
    {
      repositories: projects.map((p) => ({
        ...p,
        name: p.repo,
        homepage: p.demo,
        topics: p.stack,
      })),
      updatedAt: at,
      failed,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
