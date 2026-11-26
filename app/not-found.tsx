import Link from "next/link"

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4 pt-32 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.35em] text-primary">404</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">This post doesn&apos;t exist.</h1>
      <Link
        href="/"
        className="rounded-xl border border-primary bg-primary/10 px-6 py-3 font-mono text-sm text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        ← Back to the blog
      </Link>
    </section>
  )
}
