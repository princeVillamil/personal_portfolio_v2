import { getAllNotes } from '@/lib/notes'
import { NotesClientShell } from '@/components/notes/NotesClientShell'

export default async function NotesPage() {
  const notes = await getAllNotes()
  const allTags = [...new Set(notes.flatMap((n) => n.tags))]
  const allYears = [
    ...new Set(notes.map((n) => new Date(n.date).getFullYear())),
  ].sort((a, b) => b - a)

  return (
    <main className="max-w-[1200px] mx-auto min-h-screen pt-24 pb-24">
      <div className="border-b border-border pb-8 mb-12">
        <h1 className="font-display text-display-lg uppercase text-text leading-none">
          Thoughts and Notes.
        </h1>
      </div>
      <NotesClientShell notes={notes} allTags={allTags} allYears={allYears} />
    </main>
  )
}
