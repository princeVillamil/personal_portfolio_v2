'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutPage() {
  const skills = [
    'FastAPI',
    'Node.js',
    'PostgreSQL',
    'Redis',
    'React',
    'JavaScript',
    'WebSockets',
    'Docker',
  ]

  return (
    <main className="max-w-[1200px] mx-auto min-h-screen pt-24 pb-24 px-6 md:px-0">
      {/* Page header */}
      <div className="border-b border-border pb-8 mb-12">
        <h1 className="font-display text-display-lg uppercase text-text leading-none">
          About.
        </h1>
      </div>

      {/* 2-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12 lg:gap-20">
        {/* Left Sidebar: Quick Facts */}
        <aside className="sticky top-24 self-start w-full">
          <p className="text-text-muted text-small leading-relaxed mb-8">
            Building systems for day-to-day use, with a focus on scale and deep
            learning.
          </p>

          <div className="mb-8">
            <p className="text-caption tracking-widest uppercase text-text-muted mb-3">
              Status
            </p>
            <p className="text-small text-text font-medium">
              Graduating CS Student
              <br />
              Actively Job Seeking
            </p>
          </div>

          <div className="mb-8">
            <p className="text-caption tracking-widest uppercase text-text-muted mb-3">
              Location
            </p>
            <p className="text-small text-text">
              Based in US
              <br />
            </p>
          </div>

          <div className="mb-8">
            <p className="text-caption tracking-widest uppercase text-text-muted mb-3">
              Core Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="text-caption px-2 py-0.5 border border-border text-text bg-bg-subtle"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="https://my.linkedin.com/in/princevillamil"
            target="_blank"
            rel="noopener noreferrer"
            className="text-caption tracking-widest uppercase text-text underline underline-offset-4 hover:text-text-muted transition-colors"
          >
            Get in touch →
          </Link>
        </aside>

        {/* Main Content Area */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-16"
          >
            {/* Background Section */}
            <section>
              <h2 className="font-display text-2xl uppercase text-text mb-4">
                Background
              </h2>
              <div className="text-text-muted text-base leading-relaxed space-y-4 max-w-3xl">
                <p>
                  I grew up surrounded by games, social media, and the internet.
                  Because of that, getting into computer science felt like a
                  completely natural progression and let's be honest, the career
                  prospects and financial stability didn't hurt either, back
                  then that is...
                </p>
                <p>
                  I'm a US citizen currently completing my Computer Science
                  degree at Mapua University in the Philippines on a student
                  visa. As I approach graduation, my focus has shifted entirely
                  toward creating systems that people can rely on in their
                  day-to-day lives.
                </p>
              </div>
            </section>

            {/* Current Focus Section */}
            <section>
              <h2 className="font-display text-2xl uppercase text-text mb-4">
                Current Focus
              </h2>
              <div className="text-text-muted text-base leading-relaxed space-y-4 max-w-3xl">
                <p>
                  Right now, I am heavily focused on improving how I build
                  services for large-scale projects. I spend most of my time
                  exploring system scaling, Docker integrations, and
                  implementing efficient Redis caching to make applications as
                  fast and reliable as possible.
                </p>
              </div>
            </section>

            {/* Experience & Research Section */}
            <section>
              <h2 className="font-display text-2xl uppercase text-text mb-6">
                Selected Work & Research
              </h2>

              <div className="space-y-10">
                {/* Project 1 */}
                <div className="border-t border-border pt-6">
                  <h3 className="font-display text-lg text-text uppercase mb-2">
                    Deep Learning for Ocular Diseases
                  </h3>
                  <p className="text-caption tracking-widest uppercase text-text-muted mb-4">
                    Published • ICISS (IEEE-affiliated)
                  </p>
                  <p className="text-text-muted text-base leading-relaxed max-w-3xl">
                    Developed a deep learning framework for the simultaneous
                    classification and segmentation of multiple ocular diseases
                    using retinal fundus images. The system leverages the
                    YOLOv12-seg architecture to detect and delineate
                    pathological regions associated with Age-related Macular
                    Degeneration (AMD), Pathologic Myopia, and Cataract within a
                    unified real-time pipeline.
                  </p>
                </div>

                {/* Project 2 */}
                <div className="border-t border-border pt-6">
                  <h3 className="font-display text-lg text-text uppercase mb-2">
                    Retrieval-Augmented Generation (RAG) Pipeline
                  </h3>
                  <p className="text-caption tracking-widest uppercase text-text-muted mb-4">
                    Python • FAISS • BAAI/bge-large • Phi-3
                  </p>
                  <p className="text-text-muted text-base leading-relaxed max-w-3xl">
                    Built a RAG model featuring a complete pipeline for document
                    ingestion and preprocessing using pypdf. It handles semantic
                    chunking and dense vector embeddings via
                    BAAI/bge-large-en-v1.5, indexed with FAISS for efficient
                    similarity retrieval. The context is passed to a lightweight
                    instruction-tuned model (Phi-3-mini-4k-instruct), which
                    generates responses strictly conditioned on the retrieved
                    passages to heavily minimize hallucination.
                  </p>
                </div>

                {/* Project 3 */}
                <div className="border-t border-border pt-6">
                  <h3 className="font-display text-lg text-text uppercase mb-2">
                    Real-Time Leaderboard System
                  </h3>
                  <p className="text-caption tracking-widest uppercase text-text-muted mb-4">
                    FastAPI • Redis • WebSockets
                  </p>
                  <p className="text-text-muted text-base leading-relaxed max-w-3xl">
                    Engineered a highly responsive, real-time leaderboard
                    application. By combining FastAPI with WebSockets and Redis
                    for fast in-memory data storage, the system ensures instant
                    updates and seamless synchronization across multiple active
                    clients.
                  </p>
                </div>
              </div>
            </section>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
