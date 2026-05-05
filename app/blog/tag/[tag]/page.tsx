import Link from 'next/link'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { getPostsByTag, getAllTags } from '@/data/blog'
import { notFound } from 'next/navigation'

interface Props {
  params: { tag: string }
}

export async function generateStaticParams() {
  const tags = getAllTags()
  return tags.map((tag) => ({ tag: tag.toLowerCase().replace(/\s+/g, '-') }))
}

export default function TagPage({ params }: Props) {
  const allTags = getAllTags()
  const normalizedTag = params.tag.replace(/-/g, ' ')
  const matchedTag = allTags.find(t => t.toLowerCase() === normalizedTag.toLowerCase())
  
  if (!matchedTag) notFound()
  
  const posts = getPostsByTag(matchedTag)

  return (
    <div className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Posts tagged <span className="text-primary-400">"{matchedTag}"</span>
          </h1>
          <p className="text-slate-400">{posts.length} post{posts.length !== 1 ? 's' : ''} found</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}
              className="group flex flex-col p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all">
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span key={tag} className={`px-2 py-1 rounded-md text-xs ${
                    tag === matchedTag ? 'bg-primary-500/20 text-primary-400' : 'bg-white/5 text-slate-400'
                  }`}>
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
