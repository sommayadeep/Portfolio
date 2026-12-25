import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Download, Mail, ArrowDown } from "lucide-react";
import { base, email, linkedin } from "../lib/seo";
import { owner, studies } from "../lib/studies";
import { catalog } from "../lib/github";
import { publicSettings } from "../lib/db";
import Card from "./components/Card";
import ContactForm from "./components/ContactForm";
import AllProjectsSlider from "./components/AllProjectsSlider";
export const dynamic = "force-dynamic";
const roles = [
  [
    "Purple Beans Agro Industries",
    "Software Development Intern",
    "Jun – Jul 2026",
    "Purple-Beans",
    "Shipped a Next.js coffee storefront backed by Supabase for a client.",
    "Integrated Razorpay checkout and implemented order and inventory tracking.",
    "Resolved production build issues and refined the storefront interactions with GSAP.",
  ],
  [
    "UniConverge Pvt Ltd",
    "Intern",
    "Feb – Mar 2026",
    "upskillcampus",
    "Built a Java banking system with account objects and account-number lookups.",
    "Implemented deposits, withdrawals and balance checks with guards for insufficient funds and invalid amounts.",
    "Documented transaction workflows and practised data processing.",
  ],
];
const skills = [
  ["Languages", "C, C++, Java, Python, JavaScript, TypeScript", "/resume"],
  ["Frontend", "React, Next.js, GSAP", "/projects/purple-beans"],
  ["Backend", "Node.js, FastAPI, Django REST", "/projects/booklens"],
  [
    "Storage",
    "PostgreSQL, Supabase, MongoDB, SQLite, ChromaDB",
    "/projects/roleyukti",
  ],
  [
    "Applied AI",
    "Retrieval, agents, scikit-learn, Pandas, model evaluation",
    "/research",
  ],
  [
    "Blockchain",
    "Solidity, smart contracts, Arc Testnet",
    "/projects/trustora",
  ],
  [
    "Tools",
    "Git, GitHub, Vercel, regression testing",
    owner + "/RoleYukti/tree/HEAD/tests",
  ],
];
export default async function Home() {
  const [{ projects, at, failed }, profile] = await Promise.all([
    catalog(),
    publicSettings(),
  ]);
  const cgpa = profile.cgpa ?? 8.8;
  const featured = projects
    .filter((p) => p.featured)
    .sort(
      (a, b) =>
        studies.findIndex((s) => s.slug === a.slug) -
        studies.findIndex((s) => s.slug === b.slug),
    );
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                name: "Sommayadeep Saha",
                jobTitle: "Software Developer & AI/ML Engineer",
                url: base,
                sameAs: [owner, linkedin],
              },
              { "@type": "WebSite", name: "Sommayadeep Saha", url: base },
            ],
          }),
        }}
      />
      <section className="intro" aria-label="Introduction">
        <div className="hero">
          <div>
            <small className="available">
              {profile.availability ||
                "Open to software engineering internships"}
            </small>
            <h1>Sommayadeep Saha</h1>
            <h2>Software Developer &amp; AI/ML Engineer</h2>
            <p>
              I build full-stack applications and intelligent software systems,
              combining practical engineering, applied artificial intelligence
              and experience delivering real-world products.
            </p>
            <p>B.Tech CSE (AI &amp; ML) · SRM University AP · Class of 2028</p>
            <div className="actions">
              <a className="button primary" href="#contact">
                Hire Me ↗
              </a>
              <a className="button" href="/resume?download">
                <Download size={16} />
                Download Resume
              </a>
              <a className="button soft" href="#projects">
                Explore Projects <ArrowDown size={14} />
              </a>
            </div>
            <div className="actions social">
              <a
                href={owner}
                className="button"
                title="GitHub"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={linkedin}
                className="button"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href={email}
                className="button"
                title="Email"
                aria-label="Email"
              >
                <Mail size={21} />
              </a>
            </div>
          </div>
          <Image
            src="/portrait.webp"
            unoptimized
            width={340}
            height={340}
            preload
            alt="Illustrated portrait of Sommayadeep Saha"
          />
        </div>
        <div className="stats">
          {[
            ["2028", "Expected graduation"],
            [cgpa + "/10", "CGPA · Semester 4"],
            [roles.length, "Completed internships"],
            [at ? projects.length : "—", "Eligible public repositories"],
          ].map(([v, k]) => (
            <div key={k}>
              <strong>{v}</strong>
              {k}
            </div>
          ))}
        </div>
        <a
          className="scroll-cue"
          href="#experience"
          aria-label="Scroll to experience"
        >
          <ArrowDown size={18} />
        </a>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        {roles.map(([name, title, date, repo, ...bullets]) => (
          <article className="split job" key={name}>
            <div>
              <small>{date}</small>
              <h3>{name}</h3>
              {title}
              <p>
                <a className="button" href={owner + "/" + repo}>
                  <FaGithub />
                  Project Source
                </a>
              </p>
            </div>
            <ul>
              {bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section id="projects">
        <div className="heading">
          <h2>Featured work</h2>
          <Link className="button soft" href="/projects">
            View all projects →
          </Link>
        </div>
        <div className="grid featured">
          {featured.map((p) => (
            <Card p={p} key={p.repo} />
          ))}
        </div>
      </section>
      <AllProjectsSlider projects={projects} updatedAt={at} failed={failed} />
      <section className="split">
        <div>
          <h2>GitHub activity</h2>
          {failed && <p>GitHub unavailable. Showing saved work.</p>}
          {at && <small>Synced {new Date(at).toUTCString()}</small>}
        </div>
        <div>
          {at &&
            projects.slice(0, 4).map((p) => (
              <a className="row" key={p.repo} href={p.url}>
                <b>{p.title}</b>
                {p.language} · ★ {p.stars} · {p.updated.slice(0, 10)}
              </a>
            ))}
          <a href={owner}>GitHub profile ↗</a>
        </div>
      </section>
      <section className="split">
        <h2>Technical specialisations</h2>
        <div>
          {[
            [
              "Software engineering",
              "Separate technical coverage from eligibility",
              "roleyukti",
            ],
            [
              "Full-stack development",
              "Connect checkout to fulfilment",
              "purple-beans",
            ],
            ["Applied AI", "Retrieve passages for cited answers", "booklens"],
            ["Blockchain", "Bind submitted work to a milestone", "trustora"],
          ].map(([k, v, s]) => (
            <Link
              className="row"
              href={
                projects.some((p) => p.slug === s)
                  ? "/projects/" + s
                  : "/projects"
              }
              key={s}
            >
              <b>{k}</b>
              {v} →
            </Link>
          ))}
        </div>
      </section>
      <section className="split" id="research">
        <div>
          <h2>Applied ML research</h2>
          <Link href="/research">Read the experiments →</Link>
        </div>
        <div>
          <h3>When a better score signals leakage</h3>
          <p>
            I compared feature selection inside and outside training folds
            across 15 splits. ID3 showed its largest increase with mutual
            information.
          </p>
          <h3>Predicting engine life</h3>
          <p>
            On NASA’s FD004 subset, boosting reduced squared error while mean
            absolute error increased. I compared both metrics to understand that
            trade-off.
          </p>
        </div>
      </section>
      <section className="split" id="skills">
        <h2>Technical skills</h2>
        <div>
          {skills.map(([k, v, u]) => (
            <a
              className="row"
              key={k}
              href={
                u.startsWith("/projects/") &&
                !projects.some((p) => u === "/projects/" + p.slug)
                  ? "/projects"
                  : u
              }
            >
              <b>{k}</b>
              {v} ↗
            </a>
          ))}
        </div>
      </section>
      <section className="split">
        <h2>Achievements</h2>
        <div>
          Fourth place · SRM University AP Blockchain Hackathon
          <br />
          MongoDB Certified Associate Developer
          <p>
            <a href="/resume">View résumé ↗</a>
          </p>
        </div>
      </section>
      <section className="split" id="education">
        <h2>Education</h2>
        <div>
          <h3>SRM University AP · 2024–2028</h3>B.Tech Computer Science and
          Engineering · Artificial Intelligence &amp; Machine Learning
          <p>
            CGPA {cgpa}/10 · Data structures and algorithms, object-oriented
            programming, database systems and machine learning.
          </p>
        </div>
      </section>
      <section className="split" id="about">
        <h2>About me</h2>
        <p>
          {profile.bio ||
            "I study computer science at SRM University AP. Building a shop taught me to look beyond the checkout screen to the orders staff need to manage. I bring the same attention to AI tools, where I want readers to see the evidence behind an answer. I’m looking for a software engineering internship where I can work on reliable products and learn from the people who use them."}
        </p>
      </section>
      <section className="split" id="contact">
        <div>
          <h2>Start a conversation</h2>
          <p>Share the role and the problem your team is solving.</p>
          <a href={email}>sommayadeepsaha@gmail.com</a>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
