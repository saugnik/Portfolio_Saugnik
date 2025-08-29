'use client';

import React, { useEffect, useState, useCallback } from 'react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);
  const [mounted, setMounted] = useState(false);

  const words = ['Developer', 'Engineer', 'Innovator', 'Creator'];

  // Static particles to avoid hydration mismatch
  const particles = React.useMemo(() => {
    const staticParticles = [
      { id: 0, x: 10, y: 20, size: 4, delay: 0, duration: 3, type: 0, color: 'blue' },
      { id: 1, x: 80, y: 30, size: 6, delay: 0.5, duration: 4, type: 1, color: 'purple' },
      { id: 2, x: 20, y: 60, size: 3, delay: 1, duration: 3.5, type: 2, color: 'cyan' },
      { id: 3, x: 70, y: 80, size: 5, delay: 1.5, duration: 4.5, type: 3, color: 'pink' },
      { id: 4, x: 50, y: 10, size: 4, delay: 2, duration: 3, type: 0, color: 'indigo' },
      { id: 5, x: 90, y: 50, size: 7, delay: 0.3, duration: 4, type: 1, color: 'emerald' },
      { id: 6, x: 15, y: 90, size: 3, delay: 1.8, duration: 3.8, type: 2, color: 'blue' },
      { id: 7, x: 60, y: 40, size: 5, delay: 0.8, duration: 4.2, type: 3, color: 'purple' },
    ];
    return staticParticles;
  }, []);

  // Static floating orbs
  const floatingOrbs = React.useMemo(() => {
    const staticOrbs = [
      { id: 0, x: 20, y: 30, size: 200, delay: 0, duration: 10 },
      { id: 1, x: 70, y: 60, size: 250, delay: 1, duration: 12 },
      { id: 2, x: 40, y: 80, size: 180, delay: 2, duration: 11 },
      { id: 3, x: 80, y: 20, size: 220, delay: 3, duration: 13 },
    ];
    return staticOrbs;
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!mounted) return;
    const { clientX, clientY } = e;
    setMousePosition({ x: clientX, y: clientY });
  }, [mounted]);

  useEffect(() => {
    setMounted(true);
    setIsVisible(true);
    
    window.addEventListener('mousemove', handleMouseMove);
    
    // Word rotation effect
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 3000);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, [handleMouseMove, words.length]);

  const getParticleShape = (type: number, color: string, size: number) => {
    const baseClass = `absolute bg-${color}-400/40`;
    switch (type) {
      case 0: return `${baseClass} rounded-full`;
      case 1: return `${baseClass} rotate-45`;
      case 2: return `${baseClass} rounded-full bg-gradient-to-r from-${color}-400 to-${color}-600`;
      case 3: return `${baseClass} rounded-full shadow-lg shadow-${color}-400/50`;
      default: return `${baseClass} rounded-full`;
    }
  };

  if (!mounted) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
        <div className="max-w-6xl mx-auto px-6 py-32 relative z-20">
          <div className="text-center relative">
            <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-8 relative">
              <span className="bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
                Saugnik Aich
              </span>
              <br />
              <span className="text-4xl md:text-6xl bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
                Software Developer
              </span>
            </h1>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Enhanced Multi-layered Background */}
      <div className="absolute inset-0 -z-10">
        {/* Primary gradient layer */}
        <div 
          className="absolute inset-0 animate-pulse"
          style={{
            background: 'radial-gradient(circle at 20% 30%, rgba(29, 78, 216, 0.4) 0%, transparent 60%), radial-gradient(circle at 80% 70%, rgba(147, 51, 234, 0.4) 0%, transparent 60%), radial-gradient(circle at 40% 90%, rgba(59, 130, 246, 0.3) 0%, transparent 60%)',
            animation: 'backgroundShift 12s ease-in-out infinite'
          }}
        />
        
        {/* Secondary overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20"
          style={{
            animation: 'fadeInOut 8s ease-in-out infinite'
          }}
        />
        
        {/* Animated mesh gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(45deg, transparent 30%, rgba(59, 130, 246, 0.1) 50%, transparent 70%)',
            animation: 'meshRotate 6s ease-in-out infinite'
          }}
        />
      </div>

      {/* Floating Orbs with Enhanced Animation */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingOrbs.map((orb) => (
          <div
            key={orb.id}
            className="absolute rounded-full opacity-20 blur-3xl"
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: `${orb.size}px`,
              height: `${orb.size}px`,
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.6), rgba(147, 51, 234, 0.4), transparent)',
              animation: `floatOrb ${orb.duration}s ease-in-out infinite ${orb.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Enhanced Particle System */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className={getParticleShape(particle.type, particle.color, particle.size)}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              filter: `drop-shadow(0 0 ${particle.size}px rgba(59, 130, 246, 0.3))`,
              animation: `floatParticle ${particle.duration}s ease-in-out infinite ${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Interactive Mouse Follower */}
      <div
        className="absolute pointer-events-none z-10"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transition: 'all 0.3s ease-out',
        }}
      >
        <div 
          className="w-96 h-96 rounded-full opacity-50"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15), rgba(147, 51, 234, 0.1), transparent)',
            filter: 'blur(40px)',
            animation: 'mouseFollower 4s ease-in-out infinite',
          }}
        />
      </div>

      {/* Enhanced Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-30" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='20' height='20' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 20 0 L 0 0 0 20' fill='none' stroke='%234F46E5' stroke-width='0.5' stroke-opacity='0.3'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23grid)' /%3E%3C/svg%3E")`,
          animation: 'gridPulse 4s ease-in-out infinite'
        }}
      />

      {/* Main Content */}
      <div 
        className="max-w-6xl mx-auto px-6 py-32 relative z-20"
        style={{
          transform: `perspective(1000px) rotateX(${mousePosition.y / 100}deg) rotateY(${mousePosition.x / 100}deg)`,
          transition: 'transform 0.3s ease-out',
        }}
      >
        <div className="text-center relative">
          {/* Enhanced Main Heading */}
          <div
            className="opacity-0"
            style={{
              animation: 'fadeInUp 1.2s ease-out 0.3s forwards'
            }}
          >
            <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-8 relative">
              {/* Name with enhanced gradient */}
              <div className="relative inline-block">
                <span 
                  className="bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent relative z-10"
                  style={{
                    backgroundSize: '200% 200%',
                    animation: 'gradientFlow 3s ease-in-out infinite'
                  }}
                >
                  Saugnik Aich
                </span>
                
                {/* Animated underline */}
                <div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
                  style={{
                    width: '0%',
                    animation: 'expandWidth 1.5s ease-out 1s forwards'
                  }}
                />
              </div>
              
              <br />
              
              {/* Animated role with word rotation */}
              <div className="relative h-20 md:h-24 overflow-hidden">
                <span className="text-4xl md:text-6xl bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
                  Software{' '}
                </span>
                
                <span
                  key={currentWord}
                  className="inline-block text-4xl md:text-6xl bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent font-bold"
                  style={{
                    animation: 'wordRotate 0.6s ease-out'
                  }}
                >
                  {words[currentWord]}
                </span>
              </div>
            </h1>
          </div>

          {/* Enhanced Description */}
          <div
            className="relative mb-12 opacity-0"
            style={{
              animation: 'fadeInUp 0.8s ease-out 1.2s forwards'
            }}
          >
            <p
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed relative z-10"
              style={{
                animation: 'gentleFloat 4s ease-in-out infinite'
              }}
            >
              Crafting intelligent solutions and seamless digital experiences with{' '}
              <span 
                className="text-blue-400 font-semibold relative"
                style={{
                  animation: 'textGlow 2s ease-in-out infinite'
                }}
              >
                precision
              </span>
              {' '}and{' '}
              <span 
                className="text-purple-400 font-semibold relative"
                style={{
                  animation: 'textGlow 2s ease-in-out infinite 1s'
                }}
              >
                creativity
              </span>
              .
            </p>
            
            {/* Floating accent elements */}
            <div
              className="absolute -top-4 -left-4 w-8 h-8 bg-blue-400/20 rounded-full blur-sm"
              style={{
                animation: 'floatAccent 4s ease-in-out infinite'
              }}
            />
            <div
              className="absolute -bottom-4 -right-4 w-6 h-6 bg-purple-400/20 rounded-full blur-sm"
              style={{
                animation: 'floatAccent 5s ease-in-out infinite reverse'
              }}
            />
          </div>

          {/* Enhanced Action Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-16 opacity-0"
            style={{
              animation: 'fadeInUp 0.8s ease-out 1.6s forwards'
            }}
          >
            {/* Primary CTA Button */}
            <a 
              href="#contact" 
              className="group relative px-12 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-full shadow-2xl overflow-hidden transition-all duration-300 hover:scale-110 hover:-translate-y-2 active:scale-95"
              style={{
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)',
                animation: 'buttonGlow 2s ease-in-out infinite'
              }}
            >
              <span className="relative z-10 flex items-center gap-3">
                Hire Me
                <span
                  style={{
                    animation: 'arrowBounce 1.5s ease-in-out infinite'
                  }}
                >
                  →
                </span>
              </span>
              
              {/* Animated background layers */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 opacity-0 group-hover:opacity-100 transition-all duration-400 transform group-hover:scale-110 group-hover:rotate-1" />
              
              {/* Shimmer effect */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                style={{
                  animation: 'shimmer 2s ease-in-out infinite 3s'
                }}
              />
            </a>
            
            {/* Secondary Button */}
            <a 
              href="#projects" 
              className="group relative px-12 py-5 bg-gray-800/80 backdrop-blur-sm border-2 border-gray-600 text-gray-200 font-bold text-lg rounded-full overflow-hidden transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:border-blue-500 hover:text-blue-400 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-3">
                Explore Work
                <span
                  className="text-2xl"
                  style={{
                    animation: 'spin 2s linear infinite'
                  }}
                >
                  ⚡
                </span>
              </span>
              
              {/* Hover background */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110" />
            </a>
          </div>

          {/* Enhanced Scroll Indicator */}
          <div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-4 opacity-0"
            style={{
              animation: 'fadeInUp 0.8s ease-out 2s forwards'
            }}
          >
            <div
              className="relative"
              style={{
                animation: 'scrollBounce 2.5s ease-in-out infinite'
              }}
            >
              <div className="w-8 h-14 border-2 border-blue-400/60 rounded-full flex justify-center relative overflow-hidden">
                <div
                  className="w-1.5 h-5 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full mt-3"
                  style={{
                    animation: 'scrollDot 2.5s ease-in-out infinite'
                  }}
                />
                
                {/* Glow effect */}
                <div
                  className="absolute inset-0 border-2 border-blue-400 rounded-full"
                  style={{
                    animation: 'scrollGlow 2s ease-in-out infinite'
                  }}
                />
              </div>
            </div>
            
            <p
              className="text-sm text-gray-400 font-medium tracking-wider"
              style={{
                animation: 'textFade 3s ease-in-out infinite'
              }}
            >
              SCROLL DOWN
            </p>
            
            {/* Decorative elements */}
            <div className="absolute -left-8 top-0 w-1 h-1 bg-blue-400 rounded-full opacity-60" />
            <div className="absolute -right-8 top-4 w-1 h-1 bg-purple-400 rounded-full opacity-60" />
            <div className="absolute -left-6 bottom-0 w-0.5 h-0.5 bg-cyan-400 rounded-full opacity-40" />
          </div>
        </div>
      </div>
      
      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes backgroundShift {
          0%, 100% { 
            background: radial-gradient(circle at 20% 30%, rgba(29, 78, 216, 0.4) 0%, transparent 60%), radial-gradient(circle at 80% 70%, rgba(147, 51, 234, 0.4) 0%, transparent 60%), radial-gradient(circle at 40% 90%, rgba(59, 130, 246, 0.3) 0%, transparent 60%);
          }
          25% { 
            background: radial-gradient(circle at 70% 20%, rgba(147, 51, 234, 0.4) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(236, 72, 153, 0.4) 0%, transparent 60%), radial-gradient(circle at 90% 50%, rgba(6, 182, 212, 0.3) 0%, transparent 60%);
          }
          50% { 
            background: radial-gradient(circle at 50% 10%, rgba(236, 72, 153, 0.4) 0%, transparent 60%), radial-gradient(circle at 10% 60%, rgba(6, 182, 212, 0.4) 0%, transparent 60%), radial-gradient(circle at 80% 30%, rgba(29, 78, 216, 0.3) 0%, transparent 60%);
          }
          75% { 
            background: radial-gradient(circle at 30% 70%, rgba(6, 182, 212, 0.4) 0%, transparent 60%), radial-gradient(circle at 80% 10%, rgba(29, 78, 216, 0.4) 0%, transparent 60%), radial-gradient(circle at 60% 90%, rgba(147, 51, 234, 0.3) 0%, transparent 60%);
          }
        }
        
        @keyframes floatOrb {
          0%, 100% { transform: translate(0, 0) scale(0.8) rotate(0deg); }
          25% { transform: translate(-50px, -25px) scale(1.1) rotate(90deg); }
          50% { transform: translate(50px, 25px) scale(1.3) rotate(180deg); }
          75% { transform: translate(-25px, 50px) scale(0.9) rotate(270deg); }
        }
        
        @keyframes floatParticle {
          0%, 100% { transform: translate(0, 0) scale(0.3) rotate(0deg); opacity: 0.1; }
          50% { transform: translate(15px, -30px) scale(1.8) rotate(360deg); opacity: 0.8; }
        }
        
        @keyframes mouseFollower {
          0%, 100% { transform: scale(0.8) rotate(0deg); }
          50% { transform: scale(1.2) rotate(180deg); }
        }
        
        @keyframes gradientFlow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes expandWidth {
          from { width: 0%; }
          to { width: 100%; }
        }
        
        @keyframes wordRotate {
          0% { opacity: 0; transform: translateY(50px) scale(0.8); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        @keyframes textGlow {
          0%, 100% { text-shadow: 0 0 10px rgba(59, 130, 246, 0.5); }
          50% { text-shadow: 0 0 20px rgba(59, 130, 246, 0.8); }
        }
        
        @keyframes floatAccent {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.5) rotate(180deg); }
        }
        
        @keyframes buttonGlow {
          0%, 100% { box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 15px 35px rgba(147, 51, 234, 0.4); }
        }
        
        @keyframes arrowBounce {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(100%) skewX(-12deg); }
        }
        
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(10px) scale(1.1); }
        }
        
        @keyframes scrollDot {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(20px); }
        }
        
        @keyframes scrollGlow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        
        @keyframes textFade {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        
        @keyframes gridPulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
        
        @keyframes meshRotate {
          0% { background: linear-gradient(45deg, transparent 30%, rgba(59, 130, 246, 0.1) 50%, transparent 70%); }
          25% { background: linear-gradient(135deg, transparent 30%, rgba(147, 51, 234, 0.1) 50%, transparent 70%); }
          50% { background: linear-gradient(225deg, transparent 30%, rgba(236, 72, 153, 0.1) 50%, transparent 70%); }
          75% { background: linear-gradient(315deg, transparent 30%, rgba(6, 182, 212, 0.1) 50%, transparent 70%); }
        }
        
        @keyframes fadeInOut {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
      `}</style>
    </section>
  );
}