'use client'
import { FilterSidebar } from '@/components/experiments/FilterSidebar'
import { ProjectCard } from '@/components/experiments/ProjectCard'
import { useProjectFilter } from '@/lib/hooks/useProjectFilter'
import { projects, allTags, allYears } from '@/data/projects'
import { motion, AnimatePresence } from 'framer-motion'

export default function ExperimentsPage() {
  const { filtered, activeTags, activeYear, toggleTag, setYear, reset } =
    useProjectFilter(projects)

  return (
    <main className="max-w-[1200px] mx-auto min-h-screen pt-24 pb-24">
      {/* Page header */}
      <div className="border-b border-border pb-8 mb-12">
        <h1
          className="font-display text-display-lg uppercase text-text
                       leading-none"
        >
          Personal Experiments.
        </h1>
      </div>

      {/* 2-column layout */}
      <div
        className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12
                      lg:gap-20"
      >
        <FilterSidebar
          allTags={allTags}
          allYears={allYears}
          activeTags={activeTags}
          activeYear={activeYear}
          onToggleTag={toggleTag}
          onSetYear={setYear}
          onReset={reset}
          resultCount={filtered.length}
        />

        {/* Project list */}
        <div>
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-text text-small pt-8"
              >
                No projects match those filters.
              </motion.p>
            ) : (
              filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                >
                  <ProjectCard project={project} index={i} />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}
