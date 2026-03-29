"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { experience, education } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-4 sm:px-6 bg-surface/50 dark:bg-surface-dark/30"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-accent mb-2">
              Career
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Experience & Education
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Experience */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                  <Briefcase size={20} />
                </div>
                <h3 className="text-xl font-bold">Work Experience</h3>
              </div>

              <div className="space-y-8">
                {experience.map((exp, i) => (
                  <motion.div
                    key={exp.role}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="relative pl-8 border-l-2 border-border dark:border-border-dark"
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-white dark:border-background" />

                    <div className="p-5 rounded-2xl border border-border dark:border-border-dark bg-white dark:bg-surface-dark/50">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                        <h4 className="font-bold text-lg">{exp.role}</h4>
                        {exp.period && (
                          <span className="text-sm font-medium text-primary whitespace-nowrap">
                            {exp.period}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted mb-3">
                        {exp.company} &middot; {exp.location}
                      </p>
                      <ul className="space-y-2">
                        {exp.description.map((desc, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-sm text-muted"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                  <GraduationCap size={20} />
                </div>
                <h3 className="text-xl font-bold">Education</h3>
              </div>

              <div className="space-y-4">
                {education.map((edu, i) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="p-5 rounded-2xl border border-border dark:border-border-dark bg-white dark:bg-surface-dark/50"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold">{edu.degree}</h4>
                      <span className="text-sm font-medium text-primary">
                        {edu.year}
                      </span>
                    </div>
                    <p className="text-sm text-muted">{edu.institution}</p>
                    <p className="text-sm text-muted">{edu.location}</p>
                    {edu.cgpa && (
                      <p className="text-sm font-medium text-accent mt-2">
                        CGPA: {edu.cgpa}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
