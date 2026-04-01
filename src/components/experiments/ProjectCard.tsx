import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/types/project'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const href = project.liveUrl ?? project.githubUrl ?? '#'
  const formattedIndex = String(index + 1).padStart(3, '0')

  return (
    <article className="group border-t border-border pt-8 pb-10 mb-16 last:mb-0">
      {/* 1. Top Header Row */}
      <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4 mb-4">
        {/* ID & Title */}
        <div className="flex items-baseline gap-4 md:gap-6">
          <span className="font-mono text-caption text-text-faint pt-1">
            {formattedIndex}
          </span>
          <h2 className="font-display text-heading uppercase tracking-tight text-text group-hover:text-text-muted transition-colors duration-200 m-0">
            {project.title}
          </h2>
        </div>

        {/* Semantic Tech Tags (Matching NotesRow) */}
        <div className="flex flex-wrap gap-1.5 xl:justify-end mt-2 xl:mt-0">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-caption px-2 py-0.5 border border-border text-text-faint whitespace-nowrap bg-bg-subtle"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 2. Description */}
      <p className="text-small text-text-muted leading-relaxed max-w-3xl mb-8">
        {project.description}
      </p>

      {/* 3. Large Media Preview */}
      <Link
        href={href}
        target="_blank"
        rel="noreferrer"
        className="block relative w-full aspect-[16/9] md:aspect-[21/9] border border-border rounded-sm overflow-hidden bg-bg-subtle"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 70vw"
          priority
        />

        {/* Hover Overlay using Semantic Colors */}
        <div className="absolute inset-0 bg-bg/0 group-hover:bg-text/5 transition-colors duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-bg text-text text-caption font-medium px-4 py-2 border border-border rounded-full transform translate-y-4 group-hover:translate-y-0 shadow-sm">
            {project.liveUrl ? 'View Live' : 'View Code'}
          </span>
        </div>
      </Link>

      {/* 4. Links Row */}
      <div className="flex gap-4 mt-6 pt-4 border-t border-border">
        {project.liveUrl && (
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-caption tracking-widest uppercase text-text hover:text-text-muted transition-colors duration-200"
          >
            Live →
          </Link>
        )}
        {project.githubUrl && (
          <Link
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-caption tracking-widest uppercase text-text-muted hover:text-text transition-colors duration-200"
          >
            GitHub →
          </Link>
        )}
      </div>
    </article>
  )
}
