import { useState, useMemo } from 'react'
import type { NoteWithSlug } from '@/types/note'

export function useNoteFilter(notes: NoteWithSlug[]) {
  // Store an array of strings instead of a single string
  const [activeTags, setActiveTags] = useState<string[]>([])
  const [activeYear, setActiveYear] = useState<number | null>(null)

  const filtered = useMemo(() => {
    return notes.filter((note) => {
      // If no tags are selected, it's a match.
      // Otherwise, the note must include ALL selected tags.
      const tagMatch =
        activeTags.length === 0 ||
        activeTags.every((t) => note.tags.includes(t))

      const yearMatch =
        activeYear === null || new Date(note.date).getFullYear() === activeYear

      return tagMatch && yearMatch
    })
  }, [notes, activeTags, activeYear])

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      // If it's already selected, remove it. If not, add it to the array.
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const toggleYear = (year: number | null) => {
    setActiveYear((prev) => (prev === year ? null : year))
  }

  const reset = () => {
    setActiveTags([])
    setActiveYear(null)
  }

  return { filtered, activeTags, activeYear, toggleTag, toggleYear, reset }
}
