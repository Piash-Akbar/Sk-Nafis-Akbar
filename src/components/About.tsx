"use client";

import { motion } from "framer-motion";
import { MapPin, Briefcase, GraduationCap, Code2 } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "Projects Delivered", value: "6+" },
  { label: "Tech Stack", value: "20+" },
  { label: "Live Deployments", value: "4" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-accent mb-2">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Get to know me
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Left - Info cards */}
            <div className="lg:col-span-2 space-y-4">
              <div className="p-5 rounded-2xl border border-border dark:border-border-dark bg-surface/50 dark:bg-surface-dark/50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Briefcase size={18} />
                  </div>
                  <h3 className="font-semibold">Current Role</h3>
                </div>
                <p className="text-sm text-muted">
                  Software Engineer at Qbits Ltd.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-border dark:border-border-dark bg-surface/50 dark:bg-surface-dark/50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Code2 size={18} />
                  </div>
                  <h3 className="font-semibold">Specialization</h3>
                </div>
                <p className="text-sm text-muted">
                  React.js, Next.js, TypeScript, Tailwind CSS
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-border dark:border-border-dark bg-surface/50 dark:bg-surface-dark/50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <GraduationCap size={18} />
                  </div>
                  <h3 className="font-semibold">Education</h3>
                </div>
                <p className="text-sm text-muted">
                  M.Sc. in Physics, SUST
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-border dark:border-border-dark bg-surface/50 dark:bg-surface-dark/50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <MapPin size={18} />
                  </div>
                  <h3 className="font-semibold">Location</h3>
                </div>
                <p className="text-sm text-muted">{personalInfo.location}</p>
              </div>
            </div>

            {/* Right - Description + stats */}
            <div className="lg:col-span-3">
              <p className="text-lg leading-relaxed text-muted mb-6">
                {personalInfo.summary}
              </p>
              <p className="text-base leading-relaxed text-muted mb-10">
                Beyond web development, I have a strong background in{" "}
                <span className="text-foreground font-medium">
                  Physics and Computer Vision
                </span>
                , having delivered production-grade CV projects for defense
                clients. This analytical mindset helps me approach frontend
                challenges with precision and a data-driven perspective.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-2xl border border-border dark:border-border-dark bg-surface/50 dark:bg-surface-dark/50"
                  >
                    <div className="text-3xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
