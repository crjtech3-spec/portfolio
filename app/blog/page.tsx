import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react'
import { getPublishedPosts, getAllTags } from '@/data/blog'

export default function BlogPage() {
  const posts = getPublishedPosts()
  const allTags = getAllTags()

  return (
    <div className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-slate-400 max-w-xl">
            Thoughts, tutorials, and insights on web development, programming, and technology.
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          <Link href="/blog" className="px-4 py-2 rounded-lg bg-primary-600 text-white text-sm font-medium">
            All
          </Link>
          {allTags.map((tag) => (
            <Link
              key={tag}
              href={`/blog/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}
              className="px-4 py-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 text-sm font-medium transition-all"
            >
              {tag}
            </Link>
          ))}
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}
              className="group flex flex-col p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all">
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 rounded-md bg-primary-500/10 text-primary-400 text-xs">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors line-clamp-2 flex-grow">
                {post.title}
              </h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center gap-3 text-xs text-slate-500 mt-auto">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
