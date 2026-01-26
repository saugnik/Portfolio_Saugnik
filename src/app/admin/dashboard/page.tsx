'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { FiBarChart } from "react-icons/fi";
import {
  FiUsers,
  FiMail,
  FiFolderPlus,
  FiEdit3,
  FiSettings,
  FiLogOut,
  FiEye,
  FiMessageSquare,
  FiTrendingUp
} from 'react-icons/fi'

interface Contact {
  id: string
  name: string
  email: string
  subject: string
  createdAt: string
  status: string
}

interface Stats {
  totalProjects: number
  totalContacts: number
  totalViews: number
  recentContacts: Contact[]
}

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState<Stats>({
    totalProjects: 0,
    totalContacts: 0,
    totalViews: 0,
    recentContacts: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'loading') return
    if (!session || session.user.role !== 'ADMIN') {
      router.push('/admin/login')
      return
    }
    fetchStats()
  }, [session, status, router])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats')
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: '/admin/login' })
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Portfolio Admin</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-300">Welcome, {session.user.name || session.user.email}</span>
            <button
              onClick={handleSignOut}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <FiLogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-gray-800 min-h-screen border-r border-gray-700">
          <div className="p-6">
            <div className="space-y-2">
              <button
                onClick={() => router.push('/admin/dashboard')}
                className="w-full flex items-center space-x-3 px-4 py-3 text-white bg-blue-600 rounded-lg"
              >
                <FiBarChart className="w-5 h-5" />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => router.push('/admin/projects')}
                className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition"
              >
                <FiFolderPlus className="w-5 h-5" />
                <span>Projects</span>
              </button>

              <button
                onClick={() => router.push('/admin/blog')}
                className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition"
              >
                <FiEdit3 className="w-5 h-5" />
                <span>Blog Posts</span>
              </button>

              <button
                onClick={() => router.push('/admin/contacts')}
                className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition"
              >
                <FiMail className="w-5 h-5" />
                <span>Messages</span>
              </button>

              <button
                onClick={() => router.push('/admin/analytics')}
                className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition"
              >
                <FiTrendingUp className="w-5 h-5" />
                <span>Analytics</span>
              </button>

              <button
                onClick={() => router.push('/admin/settings')}
                className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition"
              >
                <FiSettings className="w-5 h-5" />
                <span>Settings</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8">Dashboard Overview</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Total Projects</p>
                    <p className="text-2xl font-bold text-white">{stats.totalProjects}</p>
                  </div>
                  <FiFolderPlus className="w-8 h-8 text-blue-500" />
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Total Messages</p>
                    <p className="text-2xl font-bold text-white">{stats.totalContacts}</p>
                  </div>
                  <FiMessageSquare className="w-8 h-8 text-green-500" />
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Total Views</p>
                    <p className="text-2xl font-bold text-white">{stats.totalViews}</p>
                  </div>
                  <FiEye className="w-8 h-8 text-purple-500" />
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Active User</p>
                    <p className="text-2xl font-bold text-white">1</p>
                  </div>
                  <FiUsers className="w-8 h-8 text-orange-500" />
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h3 className="text-xl font-semibold text-white mb-4">Recent Messages</h3>
                <div className="space-y-4">
                  {stats.recentContacts.length > 0 ? (
                    stats.recentContacts.slice(0, 5).map((contact) => (
                      <div key={contact.id} className="flex items-start space-x-3 p-3 bg-gray-700/50 rounded-lg">
                        <div className="flex-1">
                          <p className="text-white font-medium">{contact.name}</p>
                          <p className="text-gray-400 text-sm">{contact.subject}</p>
                          <p className="text-gray-500 text-xs mt-1">
                            {new Date(contact.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded ${contact.status === 'NEW'
                          ? 'bg-green-500/20 text-green-300'
                          : 'bg-gray-500/20 text-gray-300'
                          }`}>
                          {contact.status}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400">No recent messages</p>
                  )}
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => router.push('/admin/projects/new')}
                    className="w-full flex items-center space-x-3 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    <FiFolderPlus className="w-5 h-5" />
                    <span>Add New Project</span>
                  </button>

                  <button
                    onClick={() => router.push('/admin/blog/new')}
                    className="w-full flex items-center space-x-3 p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    <FiEdit3 className="w-5 h-5" />
                    <span>Write Blog Post</span>
                  </button>

                  <button
                    onClick={() => router.push('/')}
                    className="w-full flex items-center space-x-3 p-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                  >
                    <FiEye className="w-5 h-5" />
                    <span>View Website</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
