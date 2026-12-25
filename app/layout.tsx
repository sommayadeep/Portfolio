import "@fontsource-variable/inter";
import "./globals.css";
import Nav from "./components/Nav";
import { base, email, linkedin, seo } from "../lib/seo";
import { owner } from "../lib/studies";
export const metadata = {
  metadataBase: new URL(base),
  ...seo(
    "/",
    "Sommayadeep Saha | Software Developer & AI/ML Engineer",
    "Full-stack engineering internships, applied machine learning research and software projects by Sommayadeep Saha at SRM University AP.",
  ),
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <main className="wrap" id="main">
          {children}
        </main>
        <footer className="wrap">
          <div>
            © {new Date().getFullYear()} Sommayadeep Saha
            <br />
            Software Developer & AI/ML Engineer
          </div>
          <a href={owner}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href={email}>Email</a>
          <a href="/resume">Resume</a>
          <a href="#top">Back to top ↑</a>
        </footer>
      </body>
    </html>
  );
}
