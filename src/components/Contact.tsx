import { useRef, useState } from "react";
import type { FormEvent } from "react";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import { FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import { profile } from "../data";
import { copyEmail } from "../lib/actions";

// Optional EmailJS keys (see .env.example). Without them the form opens your e-mail app instead.
const SERVICE_ID: string | undefined = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID: string | undefined = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY: string | undefined = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const emailConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const fieldClass =
  "w-full rounded-xl border border-line bg-solid/70 px-4 py-3 text-fg outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/30";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" | "error"; message: string };

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    if (await copyEmail()) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formEl = form.current;
    if (!formEl) return;

    if (!emailConfigured) {
      const data = new FormData(formEl);
      const subject = encodeURIComponent(String(data.get("subject") || `Message from ${data.get("user_name")}`));
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("user_name")} (${data.get("user_email")})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ kind: "sent", message: "Your e-mail app should open with the message ready to send." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      await emailjs.sendForm(SERVICE_ID as string, TEMPLATE_ID as string, formEl, PUBLIC_KEY as string);
      formEl.reset();
      setStatus({ kind: "sent", message: "Message sent. Thank you, I will reply soon." });
    } catch {
      setStatus({
        kind: "error",
        message: `The message could not be sent. Please try again or write to ${profile.email}.`,
      });
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle title="Let's work together">
          Have a project, a training need or an opportunity? Send a message and I will reply as soon as I can.
        </SectionTitle>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <div className="glass flex items-center justify-between gap-3 rounded-2xl p-5">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/14 text-accent">
                  <FiMail aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-muted">Email</p>
                  <a href={`mailto:${profile.email}`} className="block truncate font-semibold hover:text-accent">
                    {profile.email}
                  </a>
                </div>
              </div>
              <button onClick={onCopy} className="icon-btn shrink-0" aria-label="Copy email address">
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              </button>
            </div>

            <div className="glass flex items-center gap-4 rounded-2xl p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/14 text-accent">
                <FiMapPin aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-muted">Location</p>
                <p className="font-semibold">{profile.location}</p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
                <FiGithub aria-hidden="true" /> GitHub
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </div>

          <motion.form
            ref={form}
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="glass space-y-4 rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Your name</span>
                <input className={fieldClass} type="text" name="user_name" autoComplete="name" required />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Your email</span>
                <input className={fieldClass} type="email" name="user_email" autoComplete="email" required />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Subject</span>
              <input className={fieldClass} type="text" name="subject" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Message</span>
              <textarea className={fieldClass} name="message" rows={5} required />
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary disabled:opacity-60">
                <FiSend aria-hidden="true" /> {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`text-sm ${status.kind === "error" ? "text-red-500" : "text-accent2"}`}
              >
                {(status.kind === "sent" || status.kind === "error") && status.message}
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
