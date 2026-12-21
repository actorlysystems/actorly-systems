'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONCEPT_PROJECTS, WORK_CATEGORIES, WorkCategory } from '@/data/work';
import { SystemBlueprintCard } from './SystemBlueprintCard';

export function WorkShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2.5">
        {WORK_CATEGORIES.map((category) => {
          const active = category === selectedCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                active
                  ? 'bg-charcoal dark:bg-teal-dark text-white shadow-[0_6px_18px_rgba(23,27,26,0.2)]'
                  : 'bg-pure-white dark:bg-[#171D1E] text-graphite/75 dark:text-warm-white/75 border border-graphite/12 dark:border-white/12 hover:border-teal-dark hover:text-graphite dark:hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Filtered Cards */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/work/${project.slug}/`}
                data-cursor="case-study"
                className="group block h-full rounded-3xl bg-pure-white dark:bg-[#171D1E] border border-graphite/10 dark:border-white/10 hover:border-teal/60 dark:hover:border-cyber-blue/50 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(23,27,26,0.09)] flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="transition-transform duration-500 group-hover:scale-[1.01]">
                    <SystemBlueprintCard
                      code={project.blueprintCode}
                      title={project.shortTitle}
                      accent={project.accentColor}
                      nodes={project.technologies.slice(0, 4)}
                    />
                  </div>
                  <span className="inline-block font-mono text-xs uppercase tracking-wider text-teal-dark dark:text-teal-light font-semibold pt-2">
                    {project.tag}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-heading font-bold text-graphite dark:text-white group-hover:text-teal-dark dark:group-hover:text-cyber-blue transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-sm text-graphite/72 dark:text-warm-white/72 leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-warm-white dark:bg-white/5 border border-graphite/10 dark:border-white/10 text-xs text-graphite/75 dark:text-warm-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-graphite/10 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-teal-dark dark:text-cyber-blue">
                  <span>View Case Study</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
