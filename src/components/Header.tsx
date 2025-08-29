'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const headerRotateX = useTransform(mouseY, [-100, 100], [2, -2]);
  const headerRotateY = useTransform(mouseX, [-100, 100], [-2, 2]);

  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY;
    setScrolled(scrollPosition > 50);
    
    // Update active section based on scroll position
    const sections = ['home', 'about', 'skills', 'projects', 'blog', 'contact'];
    const currentSection = sections.find(section => {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      }
      return false;
    });
    if (currentSection) setActiveSection(currentSection);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setMousePosition({ x, y });
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    const header = document.querySelector('header');
    if (header) {
      header.addEventListener('mousemove', handleMouseMove as any);
    }
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (header) {
        header.removeEventListener('mousemove', handleMouseMove as any);
      }
    };
  }, [handleScroll, handleMouseMove]);

  const navItems = [
    { name: 'Home', href: '#home', icon: '🏠' },
    { name: 'About', href: '#about', icon: '👨‍💼' },
    { name: 'Skills', href: '#skills', icon: '⚡' },
    { name: 'Projects', href: '#projects', icon: '🚀' },
    { name: 'Blog', href: '/blog', icon: '📝' },
    { name: 'Contact', href: '#contact', icon: '📧' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        rotateX: headerRotateX,
        rotateY: headerRotateY,
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-gray-800/95 backdrop-blur-xl border-b border-gray-700/50 shadow-2xl' 
          : 'bg-transparent'
      }`}
    >
      {/* Interactive background particle */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: scrolled 
            ? 'linear-gradient(90deg, rgba(59, 130, 246, 0.03), rgba(147, 51, 234, 0.03), rgba(59, 130, 246, 0.03))'
            : 'transparent'
        }}
        transition={{ duration: 0.5 }}
      />
      
      <div className="max-w-6xl mx-auto px-6 py-4 relative">
        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: '50%',
              }}
              animate={{
                y: [-5, 5, -5],
                opacity: [0.3, 0.8, 0.3],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
        
        <div className="flex items-center justify-between relative z-10">
          {/* Enhanced Logo */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-3 relative group cursor-pointer"
          >
            <motion.div 
              className="relative"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 via-purple-600 to-cyan-500 rounded-full flex items-center justify-center relative overflow-hidden">
                <motion.span 
                  className="text-white font-bold text-lg relative z-10"
                  animate={{
                    textShadow: [
                      '0 0 10px rgba(255, 255, 255, 0.8)',
                      '0 0 20px rgba(59, 130, 246, 0.8)',
                      '0 0 10px rgba(255, 255, 255, 0.8)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  SA
                </motion.span>
                
                {/* Rotating ring */}
                <motion.div
                  className="absolute inset-0 border-2 border-white/20 rounded-full"
                  animate={{ rotate: [0, -360] }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                
                {/* Inner glow */}
                <motion.div
                  className="absolute inset-1 bg-gradient-to-r from-blue-400/50 to-purple-400/50 rounded-full blur-sm"
                  animate={{
                    opacity: [0.5, 1, 0.5],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>
            </motion.div>
            
            <motion.span 
              className="text-2xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: scrolled ? ['0% 50%', '100% 50%', '0% 50%'] : '0% 50%',
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                backgroundSize: '200% 200%',
              }}
            >
              Saugnik
            </motion.span>
            
            {/* Hover glow effect */}
            <motion.div
              className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 blur-xl"
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Enhanced Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.name.toLowerCase();
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: -30, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ 
                    delay: index * 0.1, 
                    duration: 0.6,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  whileHover={{ 
                    scale: 1.1, 
                    y: -3,
                    rotateX: 5,
                    boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative px-4 py-2 font-medium transition-all duration-300 rounded-full group overflow-hidden ${
                    isActive 
                      ? 'text-blue-400 bg-blue-400/10 border border-blue-400/30' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <motion.div
                    className="flex items-center space-x-2 relative z-10"
                    animate={isActive ? {
                      x: [0, 2, 0],
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <motion.span 
                      className="text-sm"
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                        delay: index * 0.2
                      }}
                    >
                      {item.icon}
                    </motion.span>
                    <span>{item.name}</span>
                  </motion.div>
                  
                  {/* Active indicator */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </AnimatePresence>
                  
                  {/* Hover background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full opacity-0 group-hover:opacity-100"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Animated underline */}
                  <motion.div
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 origin-center"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                  
                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 group-hover:translate-x-full"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                </motion.a>
              )
            })}
          </nav>

          {/* Enhanced Mobile Menu Button */}
          <motion.button
            whileHover={{ 
              scale: 1.15,
              rotate: 5,
              boxShadow: '0 5px 20px rgba(59, 130, 246, 0.4)'
            }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative p-3 bg-gray-800/50 backdrop-blur-sm border border-gray-600/30 rounded-full text-gray-300 hover:text-white transition-all duration-300 overflow-hidden group"
          >
            <motion.div
              animate={isMenuOpen ? { rotate: 180 } : { rotate: 0 }}
              transition={{ duration: 0.4, ease: "backOut" }}
              className="relative z-10"
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.svg 
                    key="close"
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </motion.svg>
                ) : (
                  <motion.svg 
                    key="menu"
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M4 6h16M4 12h16M4 18h16"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                  </motion.svg>
                )}
              </AnimatePresence>
            </motion.div>
            
            {/* Background glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-purple-600/30 rounded-full opacity-0 group-hover:opacity-100"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Pulse effect */}
            <motion.div
              className="absolute inset-0 border border-blue-400/50 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.button>
        </div>
      </div>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -100, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute top-full left-0 right-0 bg-gray-800/95 backdrop-blur-xl border-t border-gray-700/50 shadow-2xl z-50 md:hidden overflow-hidden"
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-pink-900/10"
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              <div className="max-w-6xl mx-auto px-6 py-6 relative z-10">
                <div className="space-y-2">
                  {navItems.map((item, index) => {
                    const isActive = activeSection === item.name.toLowerCase();
                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        initial={{ opacity: 0, x: -50, rotateY: -90 }}
                        animate={{ opacity: 1, x: 0, rotateY: 0 }}
                        exit={{ opacity: 0, x: -50, rotateY: -90 }}
                        transition={{ 
                          delay: index * 0.1, 
                          duration: 0.5,
                          ease: [0.25, 0.46, 0.45, 0.94]
                        }}
                        whileHover={{
                          scale: 1.05,
                          x: 10,
                          backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center space-x-4 text-lg font-medium transition-all duration-300 py-4 px-6 rounded-xl relative group overflow-hidden ${
                          isActive 
                            ? 'text-blue-400 bg-blue-400/10 border border-blue-400/30' 
                            : 'text-gray-300 hover:text-white'
                        }`}
                      >
                        <motion.span 
                          className="text-xl"
                          animate={{
                            rotate: [0, 360],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "linear",
                            delay: index * 0.3
                          }}
                        >
                          {item.icon}
                        </motion.span>
                        
                        <span className="relative z-10">{item.name}</span>
                        
                        {/* Animated arrow */}
                        <motion.span
                          className="text-blue-400 opacity-0 group-hover:opacity-100 ml-auto"
                          animate={{
                            x: [0, 5, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                          }}
                        >
                          →
                        </motion.span>
                        
                        {/* Hover glow */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl opacity-0 group-hover:opacity-100"
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.3 }}
                        />
                        
                        {/* Active pulse */}
                        {isActive && (
                          <motion.div
                            className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-purple-400"
                            animate={{
                              scaleY: [0.8, 1, 0.8],
                              opacity: [0.8, 1, 0.8],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                            }}
                          />
                        )}
                      </motion.a>
                    )
                  })}
                </div>
                
                {/* Decorative elements */}
                <motion.div
                  className="flex justify-center pt-6 space-x-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  {['🌟', '⚡', '🚀'].map((emoji, index) => (
                    <motion.div
                      key={index}
                      className="w-8 h-8 flex items-center justify-center bg-gray-700/50 rounded-full"
                      animate={{
                        y: [0, -5, 0],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    >
                      {emoji}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
