import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { skillCategories } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle title="Skills">The tools I reach for to take an idea from database to interface.</SectionTitle>

        <div className="grid gap-6 lg:grid-cols-3">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="glass rounded-3xl p-6 sm:p-7"
            >
              <h3 className="font-display text-xl font-bold">{category.title}</h3>
              <ul className="mt-6 space-y-5">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-semibold">{skill.name}</span>
                      <span className="text-muted">{skill.level}%</span>
                    </div>
                    <div
                      className="h-2 overflow-hidden rounded-full bg-fg/10"
                      role="progressbar"
                      aria-label={`${skill.name} proficiency`}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <motion.div
                        className="h-full rounded-full bg-linear-to-r from-accent to-accent2"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
