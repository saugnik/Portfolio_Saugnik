'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI in Web Development",
      excerpt: "Exploring how artificial intelligence is revolutionizing the way we build web applications...",
      date: "March 15, 2024",
      readTime: "5 min read",
      image: "/api/placeholder/400/250",
      category: "AI & Tech"
    },
    {
      id: 2,
      title: "Building Scalable Microservices with Node.js",
      excerpt: "Learn best practices for creating maintainable microservices architecture...",
      date: "March 10, 2024", 
      readTime: "8 min read",
      image: "/api/placeholder/400/250",
      category: "Backend"
    },
    {
      id: 3,
      title: "Mastering Responsive Design with Tailwind CSS",
      excerpt: "Advanced techniques for creating beautiful, responsive user interfaces...",
      date: "March 5, 2024",
      readTime: "6 min read", 
      image: "/api/placeholder/400/250",
      category: "Frontend"
    }
  ];

  return (
    <section className="py-24 bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Latest from my <span className="text-blue-400">Blog</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Sharing insights, tutorials, and thoughts on technology and development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700/30 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-400/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <div className="w-full h-48 bg-gradient-to-r from-indigo-400 via-blue-500 to-purple-500 flex items-center justify-center">
                  <div className="text-white text-4xl font-bold opacity-20">
                    Blog
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                  <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full font-medium">
                    {post.category}
                  </span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">{post.date}</span>
                  <button className="text-blue-400 font-medium text-sm hover:text-blue-300 transition-colors">
                    Read More →
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors">
            View All Articles
          </button>
        </motion.div>
      </div>
    </section>
  );
}
