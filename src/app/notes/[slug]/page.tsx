import { getNoteBySlug, getAllNotes } from '@/lib/notes'
import { renderMDX } from '@/lib/mdx'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export async function generateStaticParams() {
  const notes = getAllNotes()
  return notes.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const note = getNoteBySlug(slug)
  if (!note) return {}
  //const { frontmatter } = await renderMDX(note.content)
  return {
    title: note.frontmatter.title,
    description: note.frontmatter.excerpt,
    openGraph: {
      title: note.frontmatter.title,
      description: note.frontmatter.excerpt,
    },
  }
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const note = getNoteBySlug(slug)
  if (!note) notFound()

  const { content } = await renderMDX(note.content)
  console.log(note.frontmatter)

  return (
    <main className="max-w-[1200px] mx-auto min-h-screen pt-24 pb-24">
      <div className="">
        <Link
          href="/notes"
          className="text-caption tracking-widest uppercase text-text-muted hover:text-text transition-colors mb-8 inline-block"
        >
          ← Prince Jeffrey Villamil - Notes
        </Link>
        <div className="flex gap-3 items-center mb-4">
          {/* <span className='text-caption text-text-faint tracking-widest uppercase'>{frontmatter.date}</span> */}
          <span className="text-caption text-text-faint tracking-widest uppercase">
            {new Date(note.frontmatter.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
          {note.frontmatter.tags?.map((t: string) => (
            <span
              key={t}
              className="text-caption px-2 py-0.5 border border-border text-text-faint"
            >
              {t}
            </span>
          ))}
        </div>
        <h1 className="font-display text-display-md uppercase leading-none text-text mb-10">
          {note.frontmatter.title}
        </h1>
        <article
          className="prose prose-neutral max-w-none
                            prose-headings:font-display prose-headings:uppercase
                            prose-headings:font-normal prose-headings:tracking-wide
                            prose-a:text-text prose-a:underline
                            prose-code:text-text-muted prose-code:bg-bg-subtle
                            prose-code:px-1 prose-code:rounded-none
                            dark:prose-invert"
        >
          {content}
        </article>
      </div>
    </main>
  )
}
