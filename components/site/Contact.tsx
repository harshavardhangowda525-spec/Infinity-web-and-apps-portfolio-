"use client";
import { useState, type FormEvent } from "react";
import { projectTypes, studio } from "@/lib/content";
import Reveal from "../motion/Reveal";
import { MagneticButton } from "../motion/Magnetic";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type State = { kind: "idle" } | { kind: "sent" };

export default function Contact() {
  const [types, setTypes] = useState<string[]>([projectTypes[0]]);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  const toggle = (t: string) => setTypes((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
      types,
    };
    const next: Errors = {};
    if (!body.name) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) next.email = "Enter an email address like name@company.com.";
    if (body.message.length < 10) next.message = "Tell us a little more about the project (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    const text = [
      `Hi ${studio.name}, I'd like to start a project.`,
      ``,
      `Name: ${body.name}`,
      `Email: ${body.email}`,
      `Looking for: ${body.types.length ? body.types.join(", ") : "Not sure yet"}`,
      ``,
      body.message,
    ].join("\n");
    const url = `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`;

    // Keep a copy in the server log as a backup; doesn't block opening WhatsApp.
    fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive: true }).catch(() => {});

    // Open WhatsApp straight from the click so browsers don't block it.
    const win = window.open(url, "_blank", "noopener");
    if (!win) window.location.href = url;
    setState({ kind: "sent" });
    form.reset();
    setTypes([projectTypes[0]]);
  }

  return (
    <section className="block tight" id="contact">
      <div className="wrap">
        <Reveal className="cta">
          <div>
            <span className="mono">Start a project</span>
            <h2>Let’s build something that <span className="grad">keeps going.</span></h2>
            <p>Tell us what you have in mind. Your message opens in WhatsApp, ready to send, and we reply within one working day.</p>
            <p className="mono" style={{ marginTop: 28, textTransform: "none" }}>{studio.email}</p>
          </div>
          <form onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="f-name">Your name</label>
              <input id="f-name" name="name" placeholder="Alex Morgan" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
              {errors.name && <span className="err" id="e-name">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" placeholder="alex@company.com" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
              {errors.email && <span className="err" id="e-email">{errors.email}</span>}
            </div>
            <div className="field">
              <span className="label" id="f-type-l">What do you need?</span>
              <div className="chips" role="group" aria-labelledby="f-type-l">
                {projectTypes.map((t) => (
                  <button key={t} type="button" className="chip" aria-pressed={types.includes(t)} onClick={() => toggle(t)}>{t}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-msg">Project details</label>
              <textarea id="f-msg" name="message" rows={3} placeholder="A booking app for our 4 clinics…" aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-msg" : undefined} />
              {errors.message && <span className="err" id="e-msg">{errors.message}</span>}
            </div>
            <MagneticButton className="btn btn-primary" type="submit" style={{ justifySelf: "start" }}>
              Send enquiry on WhatsApp <span className="arr">→</span>
            </MagneticButton>
            <div aria-live="polite">
              {state.kind === "sent" && <div className="notice ok">WhatsApp is opening with your message ready. Tap send there and we’ll reply within one working day.</div>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
