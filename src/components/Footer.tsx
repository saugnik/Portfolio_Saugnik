'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaArrowUp } from 'react-icons/fa';

// Consistent particle data to prevent hydration mismatch
const particleData = Array.from({ length: 20 }, (_, i) => ({
  size: Math.sin(i * 0.5) * 5 + 10,
  top: `${(i * 37) % 100}%`,
  left: `${(i * 73 + 23) % 100}%`,
  duration: (i % 5) + 10,
  delay: (i % 3) * 2,
}));

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: <FaGithub />, url: "#", label: "GitHub" },
    { icon: <FaLinkedin />, url: "#", label: "LinkedIn" },
    { icon: <FaTwitter />, url: "#", label: "Twitter" },
    { icon: <FaEnvelope />, url: "saugnikaich123@email.com", label: "Email" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-24 pb-12 overflow-hidden">
      {/* Wave pattern */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-0 rotate-180 z-10">
        <svg 
          className="relative block w-full h-20" 
          data-name="Layer 1" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-gray-50"
          ></path>
        </svg>
      </div>
      
      {/* Gradient background */}
      <motion.div 
        className="absolute inset-0 -z-10" 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600" />
        <div className="absolute inset-0 bg-black/20" />
        
        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden">
          {particleData.map((particle, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/10"
              style={{
                width: particle.size,
                height: particle.size,
                top: particle.top,
                left: particle.left,
              }}
              animate={{
                y: [0, -100],
                opacity: [0.1, 0.8, 0],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                ease: "linear",
                delay: particle.delay,
              }}
            />
          ))}
        </div>
      </motion.div>
      
      <div className="relative max-w-6xl mx-auto px-6 z-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-white mb-4">
              Let's Build Something <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">Amazing Together</span>
            </h3>
            <p className="text-gray-200 text-lg">
              Ready to turn your ideas into reality? Let's connect and create something extraordinary.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 px-8 py-3 bg-white text-blue-600 rounded-full font-semibold shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
              onClick={() => window.location.href = "#contact"}
            >
              Get In Touch
            </motion.button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center md:items-end"
          >
            <h4 className="text-xl font-semibold text-white mb-5">Connect With Me</h4>
            <div className="flex items-center gap-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  aria-label={link.label}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-full bg-white/10 text-white hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
        
        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-center">
          <motion.p 
            className="text-gray-200"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            © {currentYear} Saugnik Aich. All rights reserved.
          </motion.p>
          
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="mt-4 md:mt-0 p-3 rounded-full bg-white/10 text-white hover:bg-white hover:text-blue-600 transition-all duration-300"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            aria-label="Scroll to top"
          >
            <FaArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
