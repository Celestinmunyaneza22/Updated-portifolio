import { motion } from "framer-motion";
import { FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import { profile } from "../data";

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle title="About me" />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="space-y-5 text-lg leading-relaxed"
          >
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="text-muted">{profile.goal}</p>

            <div className="flex flex-wrap gap-3 pt-3">
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FiGithub aria-hidden="true" /> GitHub
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                <FiMail aria-hidden="true" /> Email
              </a>
              <a href={profile.cv} download className="btn btn-primary">
                <FiDownload aria-hidden="true" /> CV
              </a>
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass h-fit divide-y divide-line rounded-3xl px-6 py-2"
          >
            {profile.facts.map((fact) => (
              <div key={fact.label} className="py-4">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1 font-semibold">{fact.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
