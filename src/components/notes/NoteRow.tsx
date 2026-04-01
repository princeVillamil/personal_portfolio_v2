import Link from 'next/link'
import type { NoteWithSlug } from '@/types/note'

export function NoteRow({ note }: { note: NoteWithSlug }) {
  const year = new Date(note.date).getFullYear()
  const month = new Date(note.date).toLocaleString('default', {
    month: 'short',
  })

  return (
    <Link
      href={`/notes/${note.slug}`}
      className="group grid grid-cols-[56px_1fr_auto] gap-6 items-start border-t border-border py-6 hover:bg-bg-subtle transition-colors duration-200 px-2 -mx-2"
    >
      <span className="text-caption text-text-faint tracking-widest uppercase pt-1">
        {month} {year}
      </span>

      <div>
        <h3 className="font-display text-heading uppercase text-text leading-tight group-hover:text-text-muted transition-colors duration-200 mb-2">
          {note.title}
        </h3>
        <p className="text-small text-text-muted leading-relaxed line-clamp-2">
          {note.excerpt}
        </p>
        <span className="text-caption text-text-faint mt-2 inline-block">
          {note.readingTime} min read
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 xl:justify-end mt-2 xl:mt-0">
        {note.tags.map((tag) => (
          <span
            key={tag}
            className="text-caption px-2 py-0.5 border border-border text-text-faint whitespace-nowrap bg-bg-subtle"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}
