import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiBriefcase, FiCode, FiExternalLink, FiUserCheck, FiUsers } from "react-icons/fi";
import type { IconType } from "react-icons";
import SectionTitle from "./SectionTitle";
import { certificates, education, experience, stats } from "../data";
import type { StatIcon } from "../data";
import { prefersReducedMotion } from "../lib/actions";

const statIcons: Record<StatIcon, IconType> = {
  trainees: FiUsers,
  mentees: FiUserCheck,
  projects: FiCode,
  certificates: FiAward,
};

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (prefersReducedMotion()) {
          setValue(to);
          return;
        }
        const start = performance.now();
        const duration = 1500;
        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle title="Experience">
          Building software, and helping other people learn to build it.
        </SectionTitle>

        {/* Impact counters */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = statIcons[stat.icon];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="glass rounded-3xl p-5 sm:p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/14 text-accent">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <ol className="timeline relative space-y-10 pl-9">
            {experience.map((job) => (
              <motion.li
                key={job.role}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <span className="absolute -left-9 top-1 flex h-[1.35rem] w-[1.35rem] items-center justify-center rounded-full border-2 border-accent bg-bg">
                  <FiBriefcase size={10} className="text-accent" aria-hidden="true" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-xl font-bold sm:text-2xl">{job.role}</h3>
                  <span className="text-sm text-muted">{job.period}</span>
                </div>
                <p className="mt-1 font-semibold text-accent">{job.org}</p>
                <p className="mt-3 leading-relaxed text-muted">{job.description}</p>
                <ul className="mt-4 space-y-2 text-[0.95rem] leading-relaxed">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent2" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="space-y-6">
            <div className="glass rounded-3xl p-6">
              <h3 className="flex items-center gap-2.5 font-display text-xl font-bold">
                <FiBookOpen className="text-accent" aria-hidden="true" /> Education
              </h3>
              <ul className="mt-4 space-y-4">
                {education.map((e) => (
                  <li key={e.title}>
                    <p className="font-semibold">{e.title}</p>
                    <p className="text-sm text-muted">
                      {[e.place, e.period].filter(Boolean).join(", ")}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Certificates */}
        <div className="mt-16">
          <h3 className="mb-6 flex items-center gap-2.5 font-display text-2xl font-bold">
            <FiAward className="text-accent" aria-hidden="true" /> Certificates
          </h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certificates.map((c, i) => (
              <motion.li
                key={c.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.07 }}
                className="glass flex flex-col rounded-2xl p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent2/15 text-accent2">
                  <FiAward size={18} aria-hidden="true" />
                </span>
                <p className="mt-4 flex-1 font-semibold leading-snug">{c.title}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <p className="text-sm text-muted">{[c.issuer, c.year].filter(Boolean).join(", ")}</p>
                  {c.url && (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition hover:text-accent"
                      aria-label={`View certificate: ${c.title}`}
                    >
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
