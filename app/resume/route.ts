import { readFile } from "node:fs/promises";
import { database } from "../../lib/db";
export async function GET(request: Request) {
  let pdf;
  try {
    const { data } = await database()
      .from("resume_versions")
      .select("pdf")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (data) pdf = Buffer.from(data.pdf, "base64");
  } catch {}
  pdf ??= await readFile(process.cwd() + "/public/sommayadeep-CV.pdf");
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        (new URL(request.url).searchParams.has("download")
          ? "attachment"
          : "inline") + '; filename="Sommayadeep-Saha.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
