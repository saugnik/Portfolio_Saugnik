'use client'

import { useEffect, useState } from 'react';
import { api, type Education, type Certification, type Award, type Publication } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/Card';
import { GraduationCap, Award as AwardIcon, FileText, Trophy } from 'lucide-react';

export default function AboutPage() {
    const [education, setEducation] = useState<Education[]>([]);
    const [certifications, setCertifications] = useState<Certification[]>([]);
    const [awards, setAwards] = useState<Award[]>([]);
    const [publications, setPublications] = useState<Publication[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [eduData, certData, awardData, pubData] = await Promise.all([
                    api.getEducation(),
                    api.getCertifications(),
                    api.getAwards(),
                    api.getPublications(),
                ]);
                setEducation(eduData);
                setCertifications(certData);
                setAwards(awardData);
                setPublications(pubData);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        About Me
                    </h1>
                    <div className="prose prose-lg max-w-none">
                        <p className="text-xl text-gray-700 leading-relaxed mb-4">
                            I'm Saugnik Aich, an Electrical Engineering student at the Institute of Engineering and Management,
                            Kolkata, with a passion for Artificial Intelligence, Machine Learning, and Robotics.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            My journey in technology has led me to specialize in Large Language Models, Natural Language Processing,
                            and Autonomous Systems. I've had the privilege of working with cutting-edge technologies at companies
                            like Storyvord and NexaWings, where I've contributed to AI-driven solutions that make a real impact.
                        </p>
                    </div>
                </div>

                {/* Education */}
                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-8">
                        <GraduationCap className="h-8 w-8 text-blue-600" />
                        <h2 className="text-3xl font-bold text-gray-900">Education</h2>
                    </div>
                    <div className="space-y-6">
                        {education.map((edu) => (
                            <Card key={edu.id} hover>
                                <CardContent className="p-6">
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                                {edu.degree}
                                            </h3>
                                            <p className="text-blue-600 font-medium">{edu.school}</p>
                                        </div>
                                        <div className="text-gray-600 mt-2 md:mt-0 md:text-right">
                                            <p className="font-medium">{edu.period}</p>
                                            <p className="text-sm">{edu.location}</p>
                                            {edu.gpa && (
                                                <p className="text-sm font-semibold text-blue-600 mt-1">
                                                    CGPA: {edu.gpa}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    {edu.description && (
                                        <p className="text-gray-600">{edu.description}</p>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Certifications */}
                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-8">
                        <AwardIcon className="h-8 w-8 text-blue-600" />
                        <h2 className="text-3xl font-bold text-gray-900">Certifications</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {certifications.map((cert) => (
                            <Card key={cert.id} hover>
                                <CardContent className="p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                        {cert.title}
                                    </h3>
                                    <p className="text-blue-600 font-medium mb-1">{cert.issuer}</p>
                                    <div className="flex items-center justify-between">
                                        {cert.date && (
                                            <p className="text-sm text-gray-600">{cert.date}</p>
                                        )}
                                        {cert.url && (
                                            <a
                                                href={cert.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
                                            >
                                                View Certificate
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                </svg>
                                            </a>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Awards & Achievements */}
                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-8">
                        <Trophy className="h-8 w-8 text-blue-600" />
                        <h2 className="text-3xl font-bold text-gray-900">Awards & Achievements</h2>
                    </div>
                    <div className="space-y-6">
                        {awards.map((award) => (
                            <Card key={award.id} hover className="border-l-4 border-l-yellow-400">
                                <CardContent className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                                                <Trophy className="h-6 w-6 text-yellow-600" />
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                                {award.title}
                                            </h3>
                                            <p className="text-gray-600 mb-2">{award.description}</p>
                                            {award.date && (
                                                <p className="text-sm text-gray-500">{award.date}</p>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Publications */}
                {publications.length > 0 && (
                    <section>
                        <div className="flex items-center gap-3 mb-8">
                            <FileText className="h-8 w-8 text-blue-600" />
                            <h2 className="text-3xl font-bold text-gray-900">Publications</h2>
                        </div>
                        <div className="space-y-6">
                            {publications.map((pub) => (
                                <Card key={pub.id} hover>
                                    <CardContent className="p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-grow">
                                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                                    {pub.title}
                                                </h3>
                                                <p className="text-blue-600 font-medium mb-1">{pub.conference}</p>
                                                <div className="flex flex-wrap gap-2 items-center">
                                                    <span className={`text-xs font-medium px-2 py-1 rounded ${pub.status === 'Selected' ? 'bg-green-100 text-green-700' :
                                                        pub.status === 'Published' ? 'bg-blue-100 text-blue-700' :
                                                            'bg-yellow-100 text-yellow-700'
                                                        }`}>
                                                        {pub.status}
                                                    </span>
                                                    {pub.paper_code && (
                                                        <span className="text-sm text-gray-600">
                                                            Paper Code: {pub.paper_code}
                                                        </span>
                                                    )}
                                                    {pub.date && (
                                                        <span className="text-sm text-gray-600">{pub.date}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
