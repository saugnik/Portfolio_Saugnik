'use client'

import { useState, useEffect } from 'react'

import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'
import { FiArrowLeft, FiCalendar, FiClock, FiTag, FiLoader } from 'react-icons/fi'
import { format } from 'date-fns'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt?: string
  content: string
  category: string
  imageUrl?: string | null
  published: boolean
  featured: boolean
  readTime: number
  views: number
  createdAt: string
  updatedAt: string
  tags: { id: string; name: string }[]
}

export default function BlogPostPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/blog/${slug}`)

        if (!response.ok) {
          if (response.status === 404) {
            setError('Blog post not found')
          } else {
            setError('Failed to load blog post')
          }
          return
        }

        const data = await response.json()
        setPost(data)

        // Track page view
        await fetch('/api/analytics/page-view', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            page: `/blog/${slug}`,
            userAgent: navigator.userAgent,
            referrer: document.referrer,
          }),
        })
      } catch {
        setError('Failed to load blog post')
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchPost()
    }
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <FiLoader className="animate-spin h-8 w-8 text-blue-500" />
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            {error || 'Post not found'}
          </h1>
          <button
            onClick={() => router.push('/blog')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Back to Blog
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            onClick={() => router.push('/blog')}
            className="flex items-center text-gray-400 hover:text-white transition mb-4"
          >
            <FiArrowLeft className="w-5 h-5 mr-2" />
            Back to Blog
          </button>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Featured Image */}
        {post.imageUrl && (
          <div className="mb-8 rounded-lg relative overflow-hidden h-64 md:h-96">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
            <span className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full">
              {post.category}
            </span>
            <div className="flex items-center">
              <FiCalendar className="w-4 h-4 mr-1" />
              {format(new Date(post.createdAt), 'MMM dd, yyyy')}
            </div>
            <div className="flex items-center">
              <FiClock className="w-4 h-4 mr-1" />
              {post.readTime} min read
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-xl text-gray-400 mb-6 leading-relaxed">
              {post.excerpt}
            </p>
          )}

          {post.tags.length > 0 && (
            <div className="flex items-center space-x-2">
              <FiTag className="w-4 h-4 text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* Article Content */}
        <div className="prose prose-lg prose-invert max-w-none">
          <div
            dangerouslySetInnerHTML={{ __html: post.content }}
            className="text-gray-300 leading-relaxed"
            style={{
              fontSize: '1.125rem',
              lineHeight: '1.75',
            }}
          />
        </div>

        {/* Article Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-400">
              Published on {format(new Date(post.createdAt), 'MMMM dd, yyyy')}
            </div>
            <div className="text-sm text-gray-400">
              {post.views} views
            </div>
          </div>
        </footer>
      </article>
    </div>
  )
}
