'use client'
import { NoteRow } from '@/components/notes/NoteRow'
import { useNoteFilter } from '@/lib/hooks/useNoteFilter'
import type { NoteWithSlug } from '@/types/note'
import { clsx } from 'clsx'

interface Props {
  notes: NoteWithSlug[]
  allTags: string[]
  allYears: number[]
}

export function NotesClientShell({ notes, allTags, allYears }: Props) {
  // 1. activeTag is now activeTags (an array)
  const { filtered, activeTags, activeYear, toggleTag, toggleYear, reset } =
    useNoteFilter(notes)

  return (
    <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12 lg:gap-20">
      <aside className="sticky top-24 self-start">
        <h2 className="font-display text-2xl font-bold text-text mb-4">
          Index.
        </h2>
        <p className="text-text-muted text-small leading-relaxed mb-8 max-w-xs">
          I jot down random thoughts and take notes of things I learn to
          copy-paste later. Happy if you find something useful too.
        </p>
        <div className="mb-8">
          <p className="text-caption tracking-widest uppercase text-text-faint mb-3">
            By technology
          </p>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={clsx(
                  'text-caption px-3 py-1 border transition-all',
                  // 2. Check if the array includes the tag
                  activeTags.includes(tag)
                    ? 'bg-text text-bg border-text'
                    : 'text-text-muted border-border hover:text-text'
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-6">
          <p className="text-caption tracking-widest uppercase text-text-faint mb-3">
            By year
          </p>
          {allYears.map((year) => (
            <button
              key={year}
              onClick={() => toggleYear(year)}
              className={clsx(
                'block text-left text-small py-1 transition-colors',
                activeYear === year
                  ? 'text-text font-medium'
                  : 'text-text-muted hover:text-text'
              )}
            >
              {activeYear === year ? '→ ' : ''}
              {year}
            </button>
          ))}
        </div>

        {(activeTags.length > 0 || activeYear !== null) && (
          <>
            <p className="text-caption text-text-faint">
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            </p>
            <button
              onClick={reset}
              className="text-caption text-text-muted hover:text-text underline"
            >
              Clear filters
            </button>
          </>
        )}
      </aside>
      <div>
        {filtered.map((note) => (
          <NoteRow key={note.slug} note={note} />
        ))}
        {filtered.length === 0 && (
          <p className="text-text-muted text-small pt-8">
            No notes match those filters.
          </p>
        )}
      </div>
    </div>
  )
}
