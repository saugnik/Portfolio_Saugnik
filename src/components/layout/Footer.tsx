import Link from 'next/link';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">SA</span>
                            </div>
                            <span className="text-xl font-bold text-white">Saugnik Aich</span>
                        </div>
                        <p className="text-gray-400 mb-4 max-w-md">
                            Electrical Engineer & AI/ML Enthusiast specializing in Large Language Models,
                            Robotics, and Autonomous Systems.
                        </p>
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                            <MapPin className="h-4 w-4" />
                            <span>Kolkata, West Bengal, India</span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/projects" className="text-gray-400 hover:text-white transition-colors">
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link href="/experience" className="text-gray-400 hover:text-white transition-colors">
                                    Experience
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="text-gray-400 hover:text-white transition-colors">
                                    Blog
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Connect</h3>
                        <div className="space-y-3">
                            <a
                                href="https://github.com/saugnik"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                            >
                                <Github className="h-5 w-5" />
                                <span>GitHub</span>
                            </a>
                            <a
                                href="https://linkedin.com/in/saugnik"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                            >
                                <Linkedin className="h-5 w-5" />
                                <span>LinkedIn</span>
                            </a>
                            <a
                                href="mailto:saugnikaich12@gmail.com"
                                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                            >
                                <Mail className="h-5 w-5" />
                                <span>Email</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-gray-800">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-400 text-sm">
                            © {currentYear} Saugnik Aich. All rights reserved.
                        </p>
                        <p className="text-gray-400 text-sm mt-2 md:mt-0">
                            Built with Next.js & FastAPI
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
