"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "../../lib/studies";
import RepositoryCard from "./RepositoryCard";
export default function AllProjectsSlider({
  projects,
  updatedAt,
  failed,
}: {
  projects: Project[];
  updatedAt?: string;
  failed?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null),
    [index, setIndex] = useState(0),
    [visible, setVisible] = useState(4);

  const max = Math.max(0, projects.length - visible);
  function pitch(el: HTMLDivElement) {
    const [first, second] = el.children;
    return second
      ? second.getBoundingClientRect().left - first.getBoundingClientRect().left
      : el.clientWidth;
  }
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const step = pitch(el);
      if (!step) return;
      const count = Math.max(1, Math.round(el.clientWidth / step));
      const last = Math.max(0, projects.length - count);
      setVisible(count);
      setIndex(
        el.scrollWidth - el.clientWidth - el.scrollLeft <= 2
          ? last
          : Math.max(0, Math.min(last, Math.round(el.scrollLeft / step))),
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    el.addEventListener("scroll", update);
    update();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [projects.length]);
  function move(direction: number) {
    const el = track.current;
    if (!el) return;
    const next = Math.min(max, Math.max(0, index + direction));
    el.scrollTo({
      left: next === max ? el.scrollWidth : pitch(el) * next,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }
  return (
    <section
      id="all-projects"
      className="all-projects"
      aria-labelledby="all-projects-title"
    >
      <div className="heading">
        <div>
          <h2 id="all-projects-title">Explore my projects</h2>
          <p>
            {projects.length} eligible public repositories
            {updatedAt && (
              <>
                {" "}
                · synced{" "}
                {new Date(updatedAt).toLocaleString("en-US", {
                  timeZone: "UTC",
                  dateStyle: "medium",
                  timeStyle: "short",
                })}{" "}
                UTC
              </>
            )}
            {failed && " · showing saved data"}
          </p>
        </div>
        <div className="slider-actions">
          <Link className="button" href="/projects">
            View all projects ↗
          </Link>
          <button
            aria-label="Previous projects"
            disabled={index === 0}
            onClick={() => move(-1)}
          >
            <ArrowLeft size={17} />
          </button>
          <button
            aria-label="Next projects"
            disabled={index === max}
            onClick={() => move(1)}
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
      <div
        className="slider-viewport"
        ref={track}
        role="region"
        aria-label="All GitHub projects"
        tabIndex={0}
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) e.preventDefault();
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        {projects.map((p) => (
          <div className="slider-item" key={p.repo}>
            <RepositoryCard project={p} />
          </div>
        ))}
      </div>
      <div className="slider-progress" role="status" aria-live="polite">
        Showing {Math.min(index + 1, projects.length)}–
        {Math.min(index + visible, projects.length)} of {projects.length}
      </div>
    </section>
  );
}
