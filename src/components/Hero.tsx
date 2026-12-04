import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import { SiDocker, SiKubernetes, SiLinux, SiMongodb, SiTypescript } from "react-icons/si";
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import type { IconType } from "react-icons";
import { profile } from "../data";
import { goTo } from "../lib/actions";

const tech: { icon: IconType; label: string; color: string }[] = [
  { icon: FaReact, label: "React", color: "#38bdf8" },
  { icon: SiTypescript, label: "TypeScript", color: "#3b82f6" },
  { icon: FaNodeJs, label: "Node.js", color: "#4ade80" },
  { icon: FaPython, label: "Python", color: "#facc15" },
  { icon: SiMongodb, label: "MongoDB", color: "#22c55e" },
  { icon: SiDocker, label: "Docker", color: "#2496ed" },
  { icon: SiKubernetes, label: "Kubernetes", color: "#5b8def" },
  { icon: SiLinux, label: "Linux", color: "#f5b400" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          {profile.available && (
            <motion.p
              variants={item}
              className="glass mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold"
            >
              <span className="live-dot h-2.5 w-2.5 rounded-full bg-accent2" />
              Open to new opportunities
            </motion.p>
          )}

          <motion.h1
            variants={item}
            className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Celestin
            <br />
            Munyaneza
          </motion.h1>

          <motion.p variants={item} className="mt-6 font-display text-xl font-semibold text-accent sm:text-2xl">
            <TypeAnimation
              sequence={profile.roles.flatMap((role) => [role, 1800])}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              cursor
            />
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => goTo("projects")} className="btn btn-primary">
              <FiArrowDown aria-hidden="true" /> Explore my work
            </button>
            <a href={profile.cv} download className="btn btn-ghost">
              <FiDownload aria-hidden="true" /> Download CV
            </a>
            <button onClick={() => goTo("contact")} className="btn btn-ghost">
              <FiMail aria-hidden="true" /> Get in touch
            </button>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile">
              <FiGithub size={18} />
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile">
              <FiLinkedin size={18} />
            </a>
            <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Send an email">
              <FiMail size={18} />
            </a>
            <span className="ml-2 flex items-center gap-2 text-sm text-muted">
              <FiMapPin aria-hidden="true" /> {profile.location}
            </span>
          </motion.div>
        </motion.div>

        {/* Terminal card + technology chips (replaces the old hero photo) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="w-full"
        >
          <div className="glass overflow-hidden rounded-3xl">
            <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 font-mono text-xs text-muted">celestin@portfolio ~ </span>
            </div>
            <div className="min-h-[9.5rem] px-5 py-6 font-mono text-sm leading-7 text-accent2 sm:text-base">
              <span className="text-muted">$ </span>
              <TypeAnimation
                sequence={[
                  "npm create vite@latest my-app",
                  1500,
                  "docker build -t my-app .",
                  1500,
                  "kubectl apply -f deployment.yaml",
                  1500,
                  "git push origin main  # shipped",
                  1800,
                ]}
                wrapper="span"
                speed={60}
                repeat={Infinity}
                cursor
              />
            </div>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Technologies I use">
            {tech.map((t) => {
              const Icon = t.icon;
              return (
                <li
                  key={t.label}
                  className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold"
                >
                  <Icon size={16} style={{ color: t.color }} aria-hidden="true" />
                  {t.label}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
