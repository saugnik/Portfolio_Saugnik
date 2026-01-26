'use client'

import { useEffect, useState } from 'react';
import { api, type Experience } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/Card';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

export default function ExperiencePage() {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExperience = async () => {
            try {
                const data = await api.getExperience();
                setExperiences(data);
            } catch (error) {
                console.error('Error fetching experience:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchExperience();
    }, []);

    return (
        <div className="min-h-screen py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Work Experience
                    </h1>
                    <p className="text-xl text-gray-600">
                        My professional journey in AI/ML and software development, working on cutting-edge
                        technologies and delivering impactful solutions.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block" />

                    {/* Experience Items */}
                    <div className="space-y-12">
                        {loading ? (
                            <div className="space-y-12">
                                {[1, 2].map((i) => (
                                    <Card key={i} className="animate-pulse">
                                        <CardContent className="p-8">
                                            <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
                                            <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                                            <div className="h-4 bg-gray-200 rounded w-2/3" />
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            experiences.map((exp, index) => (
                                <div key={exp.id} className="relative">
                                    {/* Timeline Dot */}
                                    <div className="absolute left-8 -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white hidden md:block" />

                                    {/* Content */}
                                    <Card hover className="md:ml-20">
                                        <CardContent className="p-8">
                                            {/* Header */}
                                            <div className="mb-6">
                                                <div className="flex items-start justify-between mb-2">
                                                    <h2 className="text-2xl font-bold text-gray-900">
                                                        {exp.title}
                                                    </h2>
                                                    <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                                                        {index === 0 ? 'Most Recent' : ''}
                                                    </span>
                                                </div>
                                                <h3 className="text-xl text-blue-600 font-semibold mb-3">
                                                    {exp.company}
                                                </h3>
                                                <div className="flex flex-wrap gap-4 text-gray-600">
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="h-4 w-4" />
                                                        <span className="text-sm">{exp.period}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <MapPin className="h-4 w-4" />
                                                        <span className="text-sm">{exp.location}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Description */}
                                            <p className="text-gray-700 mb-6">
                                                {exp.description}
                                            </p>

                                            {/* Achievements */}
                                            {exp.achievements && exp.achievements.length > 0 && (
                                                <div className="mb-6">
                                                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                                                        Key Achievements
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {exp.achievements.map((achievement, idx) => (
                                                            <li key={idx} className="flex items-start gap-3">
                                                                <span className="flex-shrink-0 w-1.5 h-1.5 bg-blue-600 rounded-full mt-2" />
                                                                <span className="text-gray-700">{achievement}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {/* Technologies */}
                                            <div>
                                                <h4 className="text-sm font-semibold text-gray-900 mb-3">
                                                    Technologies Used
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {exp.technologies.map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Certificate Link */}
                                            {exp.certificate_url && (
                                                <div className="mt-6 pt-6 border-t border-gray-200">
                                                    <a
                                                        href={exp.certificate_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                        </svg>
                                                        View Internship Certificate
                                                    </a>
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-16 text-center">
                    <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg p-8">
                        <Briefcase className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            Interested in working together?
                        </h3>
                        <p className="text-gray-600 mb-6">
                            I&apos;m always open to discussing new opportunities and collaborations.
                        </p>
                        <a
                            href="/contact"
                            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                        >
                            Get in Touch
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
