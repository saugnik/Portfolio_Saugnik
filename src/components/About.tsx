'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';

export default function About() {
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-100, 100], [5, -5]);
  const rotateY = useTransform(mouseX, [-100, 100], [-5, 5]);

  // Generate stable particles for SSR
  const [particles] = useState(() => 
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: (i * 5.26) % 100, // Deterministic positioning
      top: (i * 7.89) % 100,
      delay: (i * 0.1) % 2,
      duration: 4 + (i % 3),
    }))
  );

  const stats = [
    { 
      number: "3+", 
      label: "Years Learning", 
      color: "text-blue-600", 
      bgColor: "from-blue-500/20 to-blue-600/20",
      description: "Continuously growing and learning new technologies",
      icon: "📚"
    },
    { 
      number: "10+", 
      label: "Projects Built", 
      color: "text-emerald-600", 
      bgColor: "from-emerald-500/20 to-emerald-600/20",
      description: "From concept to deployment across various domains",
      icon: "🚀"
    },
    { 
      number: "100%", 
      label: "Passion Driven", 
      color: "text-purple-600", 
      bgColor: "from-purple-500/20 to-purple-600/20",
      description: "Every line of code written with dedication",
      icon: "💜"
    },
    { 
      number: "URC", 
      label: "Team Member", 
      color: "text-indigo-600", 
      bgColor: "from-indigo-500/20 to-indigo-600/20",
      description: "University Rover Challenge team collaboration",
      icon: "🤝"
    },
  ];

  const skills = [
    { name: "AI/ML", level: 85, color: "from-blue-400 to-blue-600" },
    { name: "Web Dev", level: 90, color: "from-emerald-400 to-emerald-600" },
    { name: "Robotics", level: 75, color: "from-purple-400 to-purple-600" },
    { name: "Electronics", level: 80, color: "from-orange-400 to-orange-600" },
  ];

  useEffect(() => {
    setIsClient(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const containerVariants = {
    hidden: { 
      opacity: 0 
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50, 
      rotateX: -90 
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section id="about" className="py-32 bg-gray-800/50 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0">
        {isClient && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-pink-900/10"
            animate={{
              background: [
                'linear-gradient(45deg, rgba(29, 78, 216, 0.1), rgba(147, 51, 234, 0.1), rgba(236, 72, 153, 0.1))',
                'linear-gradient(135deg, rgba(147, 51, 234, 0.1), rgba(236, 72, 153, 0.1), rgba(6, 182, 212, 0.1))',
                'linear-gradient(225deg, rgba(236, 72, 153, 0.1), rgba(6, 182, 212, 0.1), rgba(29, 78, 216, 0.1))',
                'linear-gradient(315deg, rgba(6, 182, 212, 0.1), rgba(29, 78, 216, 0.1), rgba(147, 51, 234, 0.1))'
              ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        
        {/* Static background fallback for SSR */}
        {!isClient && (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-pink-900/10" />
        )}
        
        {/* Floating particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={isClient ? {
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.5, 1.5, 0.5],
            } : {}}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Enhanced Title */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "backOut" }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-5xl md:text-6xl font-extrabold text-white mb-6"
            animate={isClient ? {
              textShadow: [
                '0 0 20px rgba(59, 130, 246, 0.3)',
                '0 0 40px rgba(147, 51, 234, 0.4)',
                '0 0 20px rgba(59, 130, 246, 0.3)',
              ],
            } : {}}
            transition={{ duration: 3, repeat: Infinity }}
          >
            About{' '}
            <motion.span 
              className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
              animate={isClient ? {
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              } : {}}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Me
            </motion.span>
          </motion.h2>
          
          {/* Decorative line */}
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Enhanced Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={isClient ? {
              rotateY: rotateY,
              rotateX: rotateX,
            } : {}}
            className="relative"
          >
            {/* Enhanced Avatar */}
            <motion.div 
              variants={itemVariants}
              className="mb-12 relative"
            >
              <motion.div 
                className="w-40 h-40 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 mx-auto lg:mx-0 mb-8 flex items-center justify-center text-white text-5xl font-bold relative overflow-hidden group cursor-pointer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                animate={isClient ? {
                  boxShadow: [
                    '0 0 20px rgba(59, 130, 246, 0.3)',
                    '0 0 40px rgba(147, 51, 234, 0.4)',
                    '0 0 20px rgba(59, 130, 246, 0.3)',
                  ],
                } : {}}
                transition={{ 
                  boxShadow: { duration: 3, repeat: Infinity },
                  scale: { type: "spring", stiffness: 300 }
                }}
              >
                <motion.span 
                  className="relative z-10"
                  animate={isClient ? {
                    textShadow: [
                      '0 0 10px rgba(255, 255, 255, 0.8)',
                      '0 0 20px rgba(59, 130, 246, 0.8)',
                      '0 0 10px rgba(255, 255, 255, 0.8)',
                    ],
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  SA
                </motion.span>
                
                {/* Rotating rings */}
                {isClient && (
                  <>
                    <motion.div
                      className="absolute inset-0 border-4 border-white/20 rounded-full"
                      animate={{ rotate: [0, 360] }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <motion.div
                      className="absolute inset-2 border-2 border-blue-300/30 rounded-full"
                      animate={{ rotate: [360, 0] }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    
                    {/* Pulse effect */}
                    <motion.div
                      className="absolute -inset-4 border border-purple-400/30 rounded-full"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                  </>
                )}
              </motion.div>
            </motion.div>
            
            {/* Enhanced text with typewriter effect */}
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.p
                className="text-gray-300 text-lg leading-relaxed"
                animate={isClient ? {
                  y: [0, -2, 0],
                } : {}}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                I am{' '}
                <motion.span 
                  className="text-blue-400 font-semibold"
                  animate={isClient ? {
                    color: [
                      'rgb(59, 130, 246)',
                      'rgb(147, 51, 234)',
                      'rgb(236, 72, 153)',
                      'rgb(59, 130, 246)',
                    ],
                  } : {}}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Saugnik Aich
                </motion.span>
                , a passionate Software Developer & Full Stack Engineer with a focus on creating innovative digital solutions.
                I specialize in building intelligent systems and seamless user experiences with{' '}
                <motion.span 
                  className="text-purple-400 font-semibold"
                  animate={isClient ? {
                    textShadow: [
                      '0 0 5px rgba(147, 51, 234, 0.5)',
                      '0 0 15px rgba(147, 51, 234, 0.8)',
                      '0 0 5px rgba(147, 51, 234, 0.5)',
                    ],
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  precision and creativity
                </motion.span>
                .
              </motion.p>
              
              <motion.p
                className="text-gray-300 leading-relaxed"
                animate={isClient ? {
                  y: [0, -1, 0],
                } : {}}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              >
                With expertise in modern technologies, I specialize in full-stack development and software architecture,
                creating solutions that not only function flawlessly but also deliver exceptional user experiences. My approach combines
                technical excellence with innovative thinking to build scalable, high-performance applications.
              </motion.p>
              
              <motion.p
                className="text-gray-300 leading-relaxed"
                animate={isClient ? {
                  y: [0, -1, 0],
                } : {}}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                I am passionate about staying ahead of technology trends, participating in robotics competitions like URC,
                and using cutting-edge tools to deliver exceptional solutions. I aim to contribute to the future of digital innovation.
              </motion.p>
            </motion.div>
            
            {/* Skill bars */}
            <motion.div 
              variants={itemVariants}
              className="mt-8 space-y-4"
            >
              {skills.map((skill, index) => (
                <div key={skill.name} className="relative">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: index * 0.2,
                        duration: 1.5,
                        ease: "easeOut"
                      }}
                    >
                      {isClient && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                          animate={{
                            x: ['-100%', '100%'],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 3,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </motion.div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Enhanced Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.08, 
                  rotateY: 5,
                  z: 50,
                  boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)'
                }}
                onHoverStart={() => setHoveredStat(index)}
                onHoverEnd={() => setHoveredStat(null)}
                className="relative group cursor-pointer"
              >
                {/* Main card */}
                <motion.div
                  className={`bg-gradient-to-br ${stat.bgColor} backdrop-blur-lg p-8 rounded-3xl shadow-2xl text-center border border-gray-600/20 overflow-hidden relative`}
                  animate={hoveredStat === index ? {
                    borderColor: 'rgba(59, 130, 246, 0.5)',
                  } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {/* Background glow */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Floating icon */}
                  <motion.div
                    className="text-4xl mb-4"
                    animate={isClient ? {
                      y: [0, -10, 0],
                      rotate: hoveredStat === index ? [0, 10, -10, 0] : 0,
                    } : {}}
                    transition={{
                      y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 },
                      rotate: { duration: 0.6 }
                    }}
                  >
                    {stat.icon}
                  </motion.div>
                  
                  {/* Animated number */}
                  <motion.div 
                    className={`text-4xl md:text-5xl font-bold ${stat.color} mb-3 relative`}
                    animate={hoveredStat === index && isClient ? {
                      scale: [1, 1.2, 1],
                      textShadow: [
                        '0 0 10px rgba(59, 130, 246, 0.5)',
                        '0 0 20px rgba(59, 130, 246, 0.8)',
                        '0 0 10px rgba(59, 130, 246, 0.5)',
                      ],
                    } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {stat.number}
                    
                    {/* Number glow effect */}
                    {isClient && (
                      <motion.div
                        className="absolute inset-0 blur-lg opacity-50"
                        animate={{
                          opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.3,
                        }}
                      />
                    )}
                  </motion.div>
                  
                  <div className="text-gray-300 font-semibold text-lg mb-2">
                    {stat.label}
                  </div>
                  
                  {/* Description on hover */}
                  <AnimatePresence>
                    {hoveredStat === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-gray-400 text-sm mt-3"
                      >
                        {stat.description}
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {/* Shimmer effect */}
                  {isClient && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
                      animate={{
                        x: ['-100%', '200%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 5,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                  
                  {/* Corner decorations */}
                  <div className="absolute top-2 right-2 w-2 h-2 bg-blue-400 rounded-full opacity-30" />
                  <div className="absolute bottom-2 left-2 w-1 h-1 bg-purple-400 rounded-full opacity-40" />
                </motion.div>
                
                {/* Hover particles */}
                <AnimatePresence>
                  {hoveredStat === index && isClient && (
                    <>
                      {Array.from({ length: 6 }, (_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-blue-400 rounded-full pointer-events-none"
                          initial={{ 
                            opacity: 0, 
                            scale: 0,
                            x: '50%',
                            y: '50%',
                          }}
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                            x: `${(i * 33.33) % 200 - 100}%`, // Deterministic positioning
                            y: `${(i * 25) % 200 - 100}%`,
                          }}
                          exit={{ opacity: 0, scale: 0 }}
                          transition={{
                            duration: 1.5,
                            delay: i * 0.1,
                            ease: "easeOut",
                          }}
                        />
                      ))}
                    </>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}