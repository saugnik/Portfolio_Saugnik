'use client'

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { api, type Project } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/Card';
import { Github, ExternalLink, Search } from 'lucide-react';

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const data = await api.getProjects();
                setProjects(data);
                setFilteredProjects(data);
            } catch (error) {
                console.error('Error fetching projects:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    useEffect(() => {
        let filtered = projects;

        if (selectedCategory !== 'All') {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        if (searchQuery) {
            filtered = filtered.filter(p =>
                p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        setFilteredProjects(filtered);
    }, [selectedCategory, searchQuery, projects]);

    const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

    return (
        <div className="min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Projects
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl">
                        A collection of my work in AI/ML, Robotics, Web Development, and Automation.
                        Each project represents a unique challenge and learning experience.
                    </p>
                </div>

                {/* Filters */}
                <div className="mb-8 space-y-4">
                    {/* Search */}
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Category Filters */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === category
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results Count */}
                <div className="mb-6 text-gray-600">
                    Showing {filteredProjects.length} of {projects.length} projects
                </div>

                {/* Projects Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <Card key={i} className="animate-pulse">
                                <div className="h-48 bg-gray-200 rounded-t-lg" />
                                <CardContent className="p-6">
                                    <div className="h-6 bg-gray-200 rounded mb-4" />
                                    <div className="h-4 bg-gray-200 rounded mb-2" />
                                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : filteredProjects.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 text-lg">No projects found matching your criteria.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProjects.map((project) => (
                            <Card key={project.id} hover className="group flex flex-col">
                                {/* Project Image */}
                                {project.image_url ? (
                                    <div className="h-48 overflow-hidden rounded-t-lg relative">
                                        <Image
                                            src={project.image_url}
                                            alt={project.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        {project.featured && (
                                            <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded z-10">
                                                FEATURED
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="h-48 bg-gradient-to-br from-blue-500 to-teal-500 rounded-t-lg flex items-center justify-center relative overflow-hidden">
                                        <span className="text-white text-6xl font-bold opacity-20">
                                            {project.title.charAt(0)}
                                        </span>
                                        {project.featured && (
                                            <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded">
                                                FEATURED
                                            </div>
                                        )}
                                    </div>
                                )}

                                <CardContent className="p-6 flex flex-col flex-grow">
                                    {/* Category Badge */}
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                            {project.category}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {project.views} views
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                        {project.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-600 mb-4 flex-grow line-clamp-3">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.slice(0, 4).map((tech) => (
                                            <span key={tech} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                                {tech}
                                            </span>
                                        ))}
                                        {project.technologies.length > 4 && (
                                            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                                +{project.technologies.length - 4}
                                            </span>
                                        )}
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-3 pt-4 border-t border-gray-100">
                                        {project.github_url && (
                                            <a
                                                href={project.github_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                                            >
                                                <Github className="h-5 w-5" />
                                                <span className="text-sm">Code</span>
                                            </a>
                                        )}
                                        {project.live_url && (
                                            <a
                                                href={project.live_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                                            >
                                                <ExternalLink className="h-5 w-5" />
                                                <span className="text-sm">Live Demo</span>
                                            </a>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
