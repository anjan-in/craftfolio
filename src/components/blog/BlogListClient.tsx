'use client'

import * as React from 'react'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Search, Clock, Calendar, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Post } from '@/lib/blog'

const POSTS_PER_PAGE = 4

interface BlogListClientProps {
  initialPosts: Post[]
  allTags: string[]
}

export const BlogListClient: React.FC<BlogListClientProps> = ({ initialPosts, allTags }) => {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [selectedTag, setSelectedTag] = React.useState<string | null>(null)
  const [currentPage, setCurrentPage] = React.useState(1)

  // Filter posts based on search query and selected tag
  const filteredPosts = initialPosts.filter((post) => {
    const matchesSearch =
      post.frontmatter.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.frontmatter.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTag = selectedTag ? post.frontmatter.tags?.includes(selectedTag) : true
    return matchesSearch && matchesTag
  })

  // Pagination calculation
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE) || 1
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  )

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls */}
      <div className="space-y-6">
        <div className="max-w-md relative">
          <Input
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
            className="pl-10"
          />
          <Search className="h-4 w-4 absolute left-3 top-3 text-[var(--color-muted-foreground)]" />
        </div>

        {/* Tag Badges */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs font-mono text-[var(--color-muted-foreground)] mr-2">Filter by tag:</span>
          <Button
            size="sm"
            variant={selectedTag === null ? 'primary' : 'outline'}
            onClick={() => {
              setSelectedTag(null)
              setCurrentPage(1)
            }}
            className="h-7 text-xs"
          >
            All
          </Button>
          {allTags.map((tag) => (
            <Button
              key={tag}
              size="sm"
              variant={selectedTag === tag ? 'primary' : 'outline'}
              onClick={() => {
                setSelectedTag(tag)
                setCurrentPage(1)
              }}
              className="h-7 text-xs"
            >
              {tag}
            </Button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      {paginatedPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paginatedPosts.map((post) => (
            <Card key={post.slug} hoverEffect className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex items-center gap-4 text-xs text-[var(--color-muted-foreground)] mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.frontmatter.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingTime}
                    </span>
                  </div>
                  <CardTitle className="text-xl hover:text-[var(--color-accent)] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.frontmatter.title}</Link>
                  </CardTitle>
                  <CardDescription>{post.frontmatter.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {post.frontmatter.tags.map((tag) => (
                      <Badge key={tag} variant="accent" className="text-[11px]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </div>
              <CardFooter className="pt-4">
                <Link href={`/blog/${post.slug}`} className="w-full">
                  <Button variant="ghost" size="sm" className="w-full justify-between" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Read Article
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-[var(--color-muted-foreground)]">
          No articles found matching your query.
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 pt-8 border-t border-[var(--color-border)]">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            leftIcon={<ChevronLeft className="h-4 w-4" />}
          >
            Previous
          </Button>
          <span className="text-xs font-mono text-[var(--color-muted-foreground)]">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            rightIcon={<ChevronRight className="h-4 w-4" />}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}