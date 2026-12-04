import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import { projectFilters, projects } from "../data";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter((p) => filter === "All" || p.technologies.includes(filter));

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle title="Projects">
          Selected full-stack and machine-learning work. Filter by technology to find what matters to you.
        </SectionTitle>

        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
          {projectFilters.map((name) => (
            <button
              key={name}
              onClick={() => setFilter(name)}
              aria-pressed={filter === name}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                filter === name
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-line bg-surface text-muted hover:border-accent hover:text-fg"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="glass group flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    loading="lazy"
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold">{project.title}</h3>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tag">{tech}</span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost px-4 py-2.5 text-sm"
                    >
                      <FiGithub aria-hidden="true" /> Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary px-4 py-2.5 text-sm"
                    >
                      <FiExternalLink aria-hidden="true" /> Live demo
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
