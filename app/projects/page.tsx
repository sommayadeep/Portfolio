import Directory from "../components/Directory";
import { catalog } from "../../lib/github";
import { seo } from "../../lib/seo";
export const dynamic = "force-dynamic";
export const metadata = seo(
  "/projects",
  "Projects | Sommayadeep Saha",
  "Browse public software projects by language, technology and live demo availability.",
);
export default async function Projects() {
  const { projects, at, failed } = await catalog();
  return (
    <section>
      <h1>Engineering projects</h1>
      {failed && <p>GitHub unavailable. Showing saved or curated work.</p>}
      {at && <p>Synced {at}</p>}
      <Directory rows={projects} />
    </section>
  );
}
