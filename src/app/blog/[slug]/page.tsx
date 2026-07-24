import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Navbar } from '@/components/common/Navbar'
import { Footer } from '@/components/common/Footer'
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react'
import { getPostBySlug, getAllPosts } from '@/lib/blog'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

// Custom components passed into MDX markdown render pipeline
const mdxComponents = {
  h1: (props: any) => <h1 className="text-3xl font-bold tracking-tight mt-8 mb-4 text-[var(--color-foreground)]" {...props} />,
  h2: (props: any) => <h2 className="text-2xl font-bold tracking-tight mt-8 mb-4 text-[var(--color-foreground)] border-b border-[var(--color-border)] pb-2" {...props} />,
  h3: (props: any) => <h3 className="text-xl font-semibold tracking-tight mt-6 mb-3 text-[var(--color-foreground)]" {...props} />,
  p: (props: any) => <p className="leading-7 text-[var(--color-muted-foreground)] mb-4" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside space-y-2 mb-4 text-[var(--color-muted-foreground)]" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside space-y-2 mb-4 text-[var(--color-muted-foreground)]" {...props} />,
  code: (props: any) => (
    <code className="font-mono text-sm bg-[var(--color-muted)] text-[var(--color-accent)] px-1.5 py-0.5 rounded" {...props} />
  ),
  pre: (props: any) => (
    <pre className="font-mono text-sm bg-[var(--color-card)] border border-[var(--color-border)] p-4 rounded-xl overflow-x-auto mb-6 text-zinc-100" {...props} />
  ),
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <main id="main-content" className="pt-24">
        <Section className="max-w-3xl">
          {/* Back Navigation Button */}
          <Link href="/blog" className="inline-block mb-8">
            <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back to Articles
            </Button>
          </Link>

          {/* Article Header */}
          <div className="space-y-4 mb-10 pb-8 border-b border-[var(--color-border)]">
            <div className="flex flex-wrap gap-2">
              {post.frontmatter.tags.map((tag) => (
                <Badge key={tag} variant="accent">{tag}</Badge>
              ))}
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {post.frontmatter.title}
            </h1>
            <p className="text-lg text-[var(--color-muted-foreground)] leading-relaxed">
              {post.frontmatter.description}
            </p>
            <div className="flex items-center gap-6 text-xs text-[var(--color-muted-foreground)] pt-2 font-mono">
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                {post.frontmatter.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {post.frontmatter.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTime}
              </span>
            </div>
          </div>

          {/* Article Body */}
          <article className="prose dark:prose-invert max-w-none">
            <MDXRemote source={post.content} components={mdxComponents} />
          </article>
        </Section>
      </main>
      <Footer />
    </div>
  )
}