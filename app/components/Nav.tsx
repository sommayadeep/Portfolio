"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
const items = [
  "Experience",
  "Projects",
  "Research",
  "Skills",
  "About",
  "Contact",
];
export default function Nav() {
  const [open, set] = useState(false),
    [active, mark] = useState(""),
    path = usePathname();
  useEffect(() => {
    const update = () =>
      mark(
        path === "/"
          ? window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 2
            ? "contact"
            : items
                .filter(
                  (i) =>
                    (document
                      .getElementById(i.toLowerCase())
                      ?.getBoundingClientRect().top ?? Infinity) < 120,
                )
                .at(-1)
                ?.toLowerCase() || ""
          : path.split("/")[1],
      );
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          document.getElementById("toggle")?.focus();
        }
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) set(false);
        }}
      >
        <Link className="brand" href="/">
          Sommayadeep Saha
        </Link>
        <nav id="menu" className={open ? "open" : ""}>
          {items.map((i) => (
            <Link
              key={i}
              aria-current={active === i.toLowerCase() ? "location" : undefined}
              href={"/#" + i.toLowerCase()}
            >
              {i}
            </Link>
          ))}
        </nav>
        <Link className="button primary" href="/#contact">
          Hire Me ↗
        </Link>
        <button
          id="toggle"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => {
            if (!open)
              requestAnimationFrame(() =>
                document.querySelector<HTMLAnchorElement>("#menu a")?.focus(),
              );
            set(!open);
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
