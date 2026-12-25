"use client";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useRef, useState } from "react";
import { enquiry, opportunities } from "../../lib/form";
export default function ContactForm() {
  const widget = useRef<TurnstileInstance>(null),
    lock = useRef(false);
  const [busy, setBusy] = useState(false),
    [msg, setMsg] = useState(""),
    [errors, setErrors] = useState<Record<string, string>>({}),
    [token, setToken] = useState("");
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        if (lock.current) return;
        const form = e.currentTarget,
          data = Object.fromEntries(new FormData(form)),
          check = enquiry.safeParse(data);
        setErrors({});
        if (!check.success) {
          setErrors(
            Object.fromEntries(
              check.error.issues.map((i) => [i.path[0], i.message]),
            ),
          );
          setMsg("Check the highlighted fields.");
          return;
        }
        if (!token) return setMsg("Complete verification first.");
        lock.current = true;
        setBusy(true);
        setMsg("Sending…");
        try {
          const r = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...data, token }),
          });
          const result = await r.json();
          if (result.ok) {
            form.reset();
            setMsg("Thank you. Your enquiry has been saved.");
          } else setMsg(result.error);
        } catch {
          setMsg("Connection interrupted. Please try again or email me.");
        } finally {
          lock.current = false;
          setBusy(false);
          setToken("");
          widget.current?.reset();
        }
      }}
    >
      {Object.entries({
        name: "Full name",
        email: "Work email",
        company: "Company",
        opportunity: "Opportunity",
        job: "Job title",
        posting: "Job URL (optional)",
        message: "Message",
      }).map(([name, label]) => (
        <label key={name} className={name === "message" ? "wide" : ""}>
          {label}
          {name === "opportunity" ? (
            <select name={name}>
              {opportunities.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : name === "message" ? (
            <textarea name={name} required maxLength={4000} />
          ) : (
            <input
              name={name}
              required={name !== "posting"}
              type={
                name === "email" ? "email" : name === "posting" ? "url" : "text"
              }
              maxLength={name === "posting" ? 500 : 120}
            />
          )}
          {errors[name] && <small role="alert">{errors[name]}</small>}
        </label>
      ))}
      <input hidden name="website" tabIndex={-1} autoComplete="off" />
      <div className="wide">
        {key &&
        !(process.env.NODE_ENV === "production" && /^[123]x0{10}/.test(key)) ? (
          <Turnstile
            ref={widget}
            siteKey={key}
            options={{ action: "contact", size: "compact" }}
            onSuccess={setToken}
            onExpire={() => {
              setToken("");
              setMsg("Verification expired. Try again.");
              widget.current?.reset();
            }}
            onError={() => {
              setToken("");
              setMsg("Verification failed. Reload or email me.");
            }}
          />
        ) : (
          "Verification unavailable. Please use direct email."
        )}
      </div>
      <button disabled={busy}>{busy ? "Sending…" : "Send enquiry ↗"}</button>
      <span role="status" className="wide">
        {msg}
      </span>
    </form>
  );
}
