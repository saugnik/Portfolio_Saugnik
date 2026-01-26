'use client';

import React, { useState, useEffect } from 'react';
import { Github, ExternalLink, Eye, Heart, Loader2 } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  imageUrl?: string | null;
  featured: boolean;
  views: number;
  clicks: { timestamp: string; type: 'github' | 'live' }[];
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [likedProjects, setLikedProjects] = useState(new Set());
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/projects');
      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }
      const data = await response.json();
      setProjects(data);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  // Track project clicks
  const trackProjectClick = async (projectId: string, type: 'github' | 'live') => {
    try {
      await fetch('/api/analytics/project-click', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ projectId, type }),
      });
    } catch (error) {
      console.error('Error tracking project click:', error);
    }
  };

  const filters = [
    { name: 'All', icon: '🌟', color: 'from-purple-500 to-pink-500' },
    { name: 'Web Apps', icon: '🌐', color: 'from-blue-500 to-cyan-500' },
    { name: 'AI/ML', icon: '🤖', color: 'from-red-500 to-orange-500' },
    { name: 'Mobile', icon: '📱', color: 'from-green-500 to-emerald-500' },
    { name: 'Data Science', icon: '📊', color: 'from-orange-500 to-yellow-500' }
  ];

  // Get unique categories from projects
  /*
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
  const dynamicFilters = categories.map(category => {
    const existingFilter = filters.find(f => f.name === category);
    return existingFilter || {
      name: category,
      icon: '💼',
      color: 'from-gray-500 to-gray-600'
    };
  });
  */

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const toggleLike = (projectId: string) => {
    setLikedProjects((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(projectId)) {
        newSet.delete(projectId);
      } else {
        newSet.add(projectId);
      }
      return newSet;
    });
  };

  return (
    <section id="projects" className="py-32 bg-gray-800/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
            Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter.name}
              onClick={() => setActiveFilter(filter.name)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${activeFilter === filter.name
                  ? `bg-gradient-to-r ${filter.color} text-white shadow-lg shadow-purple-500/25`
                  : 'bg-gray-800/60 backdrop-blur-sm text-gray-300 hover:bg-gray-700/60 border border-gray-600/30'
                }`}
            >
              <span className="mr-2">{filter.icon}</span>
              {filter.name}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
            <span className="ml-2 text-gray-400">Loading projects...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <p className="text-red-400 mb-4">{error}</p>
            <button
              onClick={fetchProjects}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Retry
            </button>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
                className="group relative bg-gray-800/60 backdrop-blur-xl border border-gray-700/30 rounded-2xl shadow-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-purple-500/20"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Like button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(project.id);
                  }}
                  className="absolute top-4 left-4 z-20 p-2 bg-black/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110 active:scale-90"
                >
                  <Heart
                    className={`w-4 h-4 ${likedProjects.has(project.id) ? 'text-red-500 fill-current' : 'text-white'
                      }`}
                  />
                </button>

                {/* Content */}
                <div className="p-8 relative z-10">
                  <h3
                    className={`text-2xl font-bold text-white mb-3 leading-tight transition-all duration-500 ${hoveredProject === index ? 'text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text' : ''
                      }`}
                  >
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                  {/* Technologies */}
                  <div className="flex gap-2 flex-wrap mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-700/50 backdrop-blur-sm rounded-full text-sm text-gray-300 border border-gray-600/30 hover:bg-gray-600/50 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links and stats */}
                  <div className="flex gap-3 items-center">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-gray-900/80 backdrop-blur-sm rounded-full hover:bg-gray-800/80 transition-all duration-300 transform hover:scale-110 group/link"
                        onClick={(e) => {
                          e.stopPropagation();
                          trackProjectClick(project.id, 'github');
                        }}
                      >
                        <Github className="text-white w-4 h-4 group-hover/link:text-purple-400" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-blue-600/80 backdrop-blur-sm rounded-full hover:bg-blue-500/80 transition-all duration-300 transform hover:scale-110 group/link"
                        onClick={(e) => {
                          e.stopPropagation();
                          trackProjectClick(project.id, 'live');
                        }}
                      >
                        <ExternalLink className="text-white w-4 h-4 group-hover/link:text-blue-200" />
                      </a>
                    )}
                    <div className="flex items-center gap-2 text-sm text-gray-400 ml-auto">
                      <Eye className="text-blue-400 w-4 h-4" />
                      <span>{mounted ? project.views : 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px) rotateX(-15deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0deg);
          }
        }
      `}</style>
    </section>
  );
}
