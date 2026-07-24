import { Section } from '@/components/ui/Section'
import { Navbar } from '@/components/common/Navbar'
import { Footer } from '@/components/common/Footer'
import { BlogListClient } from '@/components/blog/BlogListClient'
import { getAllPosts, getAllTags } from '@/lib/blog'

export default function BlogListingPage() {
  // Safe Node.js file system calls executed strictly on the server
  const posts = getAllPosts()
  const tags = getAllTags()

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <main id="main-content" className="pt-24">
        <Section title="Technical Blog & Articles" subtitle="Thoughts on frontend architecture, UI performance, and engineering practices.">
          <BlogListClient initialPosts={posts} allTags={tags} />
        </Section>
      </main>
      <Footer />
    </div>
  )
}