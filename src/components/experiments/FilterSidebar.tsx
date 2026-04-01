'use client'
import { clsx } from 'clsx'

interface FilterSidebarProps {
  allTags: string[]
  allYears: number[]
  activeTags: string[]
  activeYear: number | null
  onToggleTag: (tag: string) => void
  onSetYear: (year: number | null) => void
  onReset: () => void
  resultCount: number
}

export function FilterSidebar({
  allTags,
  allYears,
  activeTags,
  activeYear,
  onToggleTag,
  onSetYear,
  onReset,
  resultCount,
}: FilterSidebarProps) {
  const hasFilters = activeTags.length > 0 || activeYear !== null

  return (
    <aside className="sticky top-24 self-start w-full">
      <h2 className="font-display text-2xl font-bold text-text mb-4">Index.</h2>
      <p className="text-text-muted text-small leading-relaxed mb-8 max-w-xs">
        My adventure with different technologies to discover new patterns,
        tools, and visual structures.
      </p>

      {/* Tech Filter (Pill Style from Notes) */}
      <div className="mb-8">
        <p className="text-caption tracking-widest uppercase text-text-faint mb-3">
          By technology
        </p>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => onToggleTag(tag)}
              className={clsx(
                'text-caption px-3 py-1 border transition-all cursor-pointer',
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

      {/* Year Filter (List Style from Notes) */}
      <div className="mb-6">
        <p className="text-caption tracking-widest uppercase text-text-faint mb-3">
          By year
        </p>
        <div className="flex flex-col gap-1">
          {allYears.map((year) => (
            <button
              key={year}
              onClick={() => onSetYear(year)}
              className={clsx(
                'block text-left text-small py-1 transition-colors cursor-pointer',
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
      </div>

      {/* Utilities */}
      {hasFilters && (
        <div className="mt-8 flex flex-col items-start gap-2">
          {/* Kept the result count for utility, but matched the minimal Notes aesthetic */}
          <p className="text-caption text-text-faint">
            {resultCount} result{resultCount !== 1 ? 's' : ''}
          </p>
          <button
            onClick={onReset}
            className="text-caption text-text-muted hover:text-text underline decoration-1 underline-offset-2 transition-colors cursor-pointer p-0 border-none bg-transparent"
          >
            Clear filters
          </button>
        </div>
      )}
    </aside>
  )
}
