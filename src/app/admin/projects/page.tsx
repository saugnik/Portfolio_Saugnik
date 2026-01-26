'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import {
  FiPlus,
  FiEdit3,
  FiTrash2,
  FiEye,
  FiExternalLink,
  FiGithub,
  FiArrowLeft,
  FiLoader
} from 'react-icons/fi'

interface Project {
  id: string
  title: string
  description: string
  category: string
  technologies: string[]
  githubUrl?: string | null
  liveUrl?: string | null
  imageUrl?: string | null
  featured: boolean
  published: boolean
  views: number
  createdAt: string
  updatedAt: string
}

export default function AdminProjects() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    if (status === 'loading') return
    if (!session || session.user.role !== 'ADMIN') {
      router.push('/admin/login')
      return
    }
    fetchProjects()
  }, [session, status, router])

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/admin/projects')
      if (response.ok) {
        const data = await response.json()
        setProjects(data)
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    setDeleting(id)
    try {
      const response = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setProjects(projects.filter(p => p.id !== id))
      }
    } catch (error) {
      console.error('Error deleting project:', error)
    } finally {
      setDeleting(null)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <FiLoader className="animate-spin h-8 w-8 text-blue-500" />
      </div>
    )
  }

  if (!session) return null

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.push('/admin/dashboard')}
              className="flex items-center text-gray-400 hover:text-white transition"
            >
              <FiArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </button>
            <h1 className="text-2xl font-bold text-white">Manage Projects</h1>
          </div>
          <button
            onClick={() => router.push('/admin/projects/new')}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <FiPlus className="w-4 h-4 mr-2" />
            Add Project
          </button>
        </div>
      </header>

      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          {projects.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 mb-4">No projects found</p>
              <button
                onClick={() => router.push('/admin/projects/new')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Create Your First Project
              </button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <div key={project.id} className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                  {/* Project Image */}
                  {project.imageUrl && (
                    <div className="h-48 bg-gray-700 relative overflow-hidden">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6">
                    {/* Project Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">
                          {project.title}
                        </h3>
                        <span className="px-2 py-1 text-xs bg-blue-600/20 text-blue-300 rounded">
                          {project.category}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {project.featured && (
                          <span className="px-2 py-1 text-xs bg-yellow-600/20 text-yellow-300 rounded">
                            Featured
                          </span>
                        )}
                        <span className={`px-2 py-1 text-xs rounded ${project.published
                          ? 'bg-green-600/20 text-green-300'
                          : 'bg-gray-600/20 text-gray-300'
                          }`}>
                          {project.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center text-sm text-gray-400 mb-4">
                      <FiEye className="w-4 h-4 mr-1" />
                      <span>{project.views} views</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-gray-400 hover:text-white transition"
                          >
                            <FiGithub className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-gray-400 hover:text-white transition"
                          >
                            <FiExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => router.push(`/admin/projects/edit/${project.id}`)}
                          className="p-2 text-blue-400 hover:text-blue-300 transition"
                        >
                          <FiEdit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteProject(project.id)}
                          disabled={deleting === project.id}
                          className="p-2 text-red-400 hover:text-red-300 transition disabled:opacity-50"
                        >
                          {deleting === project.id ? (
                            <FiLoader className="w-4 h-4 animate-spin" />
                          ) : (
                            <FiTrash2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
