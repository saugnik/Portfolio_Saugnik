'use client';

import React, { useState } from 'react';
import { Code, Database, Brain, Cloud, Server, Palette, Laptop, Settings, Cog } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);

  const skillCategories = [
    {
      title: 'Web Development',
      icon: <Code className="text-2xl" />,
      color: 'from-blue-400 to-cyan-500',
      skills: [
        { name: 'React/Next.js', icon: <Code />, level: 92, color: 'from-cyan-400 to-blue-500', description: 'Modern React ecosystem with SSR/SSG, hooks, and context' },
        { name: 'JavaScript/TypeScript', icon: <Laptop />, level: 90, color: 'from-yellow-400 to-orange-500', description: 'ES6+, async/await, type safety, and modern JS patterns' },
        { name: 'HTML5/CSS3', icon: <Palette />, level: 88, color: 'from-green-400 to-emerald-500', description: 'Semantic markup, flexbox, grid, and CSS animations' },
        { name: 'Tailwind CSS', icon: <Palette />, level: 85, color: 'from-pink-400 to-rose-500', description: 'Utility-first CSS framework with responsive design' },
      ]
    },
    {
      title: 'Backend & APIs',
      icon: <Server className="text-2xl" />,
      color: 'from-purple-400 to-pink-500',
      skills: [
        { name: 'Node.js/Express', icon: <Server />, level: 88, color: 'from-green-400 to-teal-500', description: 'Server-side JavaScript, RESTful APIs, middleware architecture' },
        { name: 'Python/Django', icon: <Brain />, level: 85, color: 'from-blue-400 to-purple-500', description: 'Web frameworks, ORM, authentication, and scalable backends' },
        { name: 'REST/GraphQL APIs', icon: <Cloud />, level: 87, color: 'from-orange-400 to-red-500', description: 'API design, documentation, versioning, and optimization' },
        { name: 'Database Design', icon: <Database />, level: 83, color: 'from-indigo-400 to-purple-500', description: 'SQL/NoSQL databases, schema design, and query optimization' },
      ]
    },
    {
      title: 'AI & Machine Learning',
      icon: <Brain className="text-2xl" />,
      color: 'from-emerald-400 to-teal-500',
      skills: [
        { name: 'Python/TensorFlow', icon: <Brain />, level: 90, color: 'from-blue-400 to-purple-500', description: 'Machine learning models, neural networks, and deep learning' },
        { name: 'Computer Vision', icon: <Settings />, level: 82, color: 'from-orange-400 to-red-500', description: 'Image processing, object detection, OpenCV, and CNN models' },
        { name: 'Data Science', icon: <Database />, level: 78, color: 'from-green-400 to-teal-500', description: 'Statistical analysis, pandas, numpy, matplotlib, and insights' },
        { name: 'NLP & LLMs', icon: <Brain />, level: 85, color: 'from-purple-400 to-pink-500', description: 'Natural language processing, transformers, and language models' },
      ]
    },
    {
      title: 'DevOps & Cloud',
      icon: <Cloud className="text-2xl" />,
      color: 'from-orange-400 to-red-500',
      skills: [
        { name: 'Git & GitHub', icon: <Code />, level: 93, color: 'from-gray-400 to-gray-600', description: 'Version control, branching strategies, code collaboration' },
        { name: 'Docker/Kubernetes', icon: <Cloud />, level: 82, color: 'from-blue-400 to-blue-600', description: 'Containerization, orchestration, microservices deployment' },
        { name: 'AWS/Azure/GCP', icon: <Cloud />, level: 85, color: 'from-orange-400 to-yellow-500', description: 'Cloud infrastructure, serverless, scaling, and monitoring' },
        { name: 'CI/CD Pipelines', icon: <Cog />, level: 80, color: 'from-green-400 to-emerald-500', description: 'Automated testing, deployment workflows, and DevOps practices' },
      ]
    }
  ];

  const filteredSkills = skillCategories[activeCategory].skills;

  return (
    <section id="skills" className="py-32 bg-gray-800/50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-pink-900/10"></div>
        
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${4 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
            My{' '}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          
          {/* Decorative line */}
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto rounded-full"></div>
        </div>

        {/* Category Navigation */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {skillCategories.map((category, index) => (
            <button
              key={category.title}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 transform hover:scale-105 active:scale-95 ${
                activeCategory === index
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg shadow-purple-500/25`
                  : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
              }`}
            >
              {category.icon}
              {category.title}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredSkills.map((skill, skillIndex) => (
            <div
              key={skill.name}
              className="relative group cursor-pointer transition-all duration-300 hover:scale-105"
              onMouseEnter={() => setHoveredSkill(skillIndex)}
              onMouseLeave={() => setHoveredSkill(null)}
              style={{
                animation: `fadeInUp 0.8s ease-out ${skillIndex * 0.1}s both`,
              }}
            >
              <div className="bg-gray-800/60 backdrop-blur-lg rounded-3xl p-8 border border-gray-700/30 relative overflow-hidden h-full transition-all duration-300 group-hover:border-purple-500/50 group-hover:shadow-2xl group-hover:shadow-purple-500/10">
                {/* Skill Icon */}
                <div className="flex justify-center mb-4">
                  <div 
                    className={`text-4xl text-gray-300 group-hover:text-white transition-all duration-300 ${
                      hoveredSkill === skillIndex ? 'transform scale-125' : ''
                    }`}
                  >
                    {skill.icon}
                  </div>
                </div>
                
                {/* Progress Circle */}
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="35"
                      fill="none"
                      stroke="rgba(55, 65, 81, 0.3)"
                      strokeWidth="6"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="35"
                      fill="none"
                      stroke="url(#gradient-purple-blue)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 35}`}
                      strokeDashoffset={`${2 * Math.PI * 35 * (1 - skill.level / 100)}`}
                      className="transition-all duration-1000 ease-out"
                      style={{
                        animationDelay: `${skillIndex * 0.1}s`,
                      }}
                    />
                    <defs>
                      <linearGradient id="gradient-purple-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgb(147, 51, 234)" />
                        <stop offset="50%" stopColor="rgb(59, 130, 246)" />
                        <stop offset="100%" stopColor="rgb(236, 72, 153)" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {/* Percentage Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">
                      {skill.level}%
                    </span>
                  </div>
                </div>
                
                {/* Skill Info */}
                <div className="text-center">
                  <h3 
                    className={`text-xl font-bold text-white mb-2 transition-all duration-300 ${
                      hoveredSkill === skillIndex 
                        ? 'text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text' 
                        : ''
                    }`}
                  >
                    {skill.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {skill.description}
                  </p>
                </div>
                
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:via-blue-500/10 group-hover:to-cyan-500/10 transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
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