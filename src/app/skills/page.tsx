'use client'

import { useEffect, useState } from 'react';
import { api, type Skill } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/Card';
import { Code, Cpu, Wrench, Users, Zap } from 'lucide-react';

const categoryIcons: Record<string, React.ElementType> = {
    'AI & ML': Cpu,
    'Robotics & Control': Zap,
    'Programming': Code,
    'Web Development': Code,
    'Tools & Technologies': Wrench,
    'Project Management': Users,
};

export default function SkillsPage() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const data = await api.getSkills();
                setSkills(data);
            } catch (error) {
                console.error('Error fetching skills:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSkills();
    }, []);

    return (
        <div className="min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Skills & Expertise
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl">
                        A comprehensive overview of my technical skills, tools, and technologies
                        I work with across AI/ML, Robotics, Web Development, and more.
                    </p>
                </div>

                {/* Skills Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <Card key={i} className="animate-pulse">
                                <CardContent className="p-6">
                                    <div className="h-6 bg-gray-200 rounded mb-4" />
                                    <div className="space-y-2">
                                        <div className="h-4 bg-gray-200 rounded" />
                                        <div className="h-4 bg-gray-200 rounded" />
                                        <div className="h-4 bg-gray-200 rounded w-2/3" />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {skills.map((skill) => {
                            const Icon = categoryIcons[skill.category] || Code;

                            return (
                                <Card key={skill.id} hover className="group">
                                    <CardContent className="p-6">
                                        {/* Icon & Title */}
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                                                <Icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {skill.category}
                                                </h3>
                                                <p className="text-sm text-gray-600">
                                                    {skill.items.length} skills
                                                </p>
                                            </div>
                                        </div>

                                        {/* Skills List */}
                                        <div className="space-y-2">
                                            {skill.items.map((item) => (
                                                <div
                                                    key={item}
                                                    className="flex items-center gap-2 text-gray-700"
                                                >
                                                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full flex-shrink-0" />
                                                    <span className="text-sm">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}

                {/* Additional Info */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="bg-gradient-to-br from-blue-50 to-teal-50 border-0">
                        <CardContent className="p-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                Always Learning
                            </h3>
                            <p className="text-gray-700 mb-4">
                                I&apos;m constantly expanding my skill set and staying up-to-date with the latest
                                technologies in AI, ML, and software development.
                            </p>
                            <p className="text-gray-600">
                                Currently exploring: Advanced Reinforcement Learning, Transformer Architectures,
                                and Edge AI Deployment.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-0">
                        <CardContent className="p-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                Collaboration
                            </h3>
                            <p className="text-gray-700 mb-4">
                                I believe in the power of collaboration and knowledge sharing. I&apos;m always
                                open to working on interesting projects and learning from others.
                            </p>
                            <a
                                href="/contact"
                                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                            >
                                Let&apos;s collaborate →
                            </a>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
