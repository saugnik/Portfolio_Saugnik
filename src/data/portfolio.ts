// Portfolio Data - Replace with your actual information
export const portfolioData = {
  // Personal Information
  personal: {
    name: "Your Name",
    title: "AI & Web Developer",
    subtitle: "Crafting intelligent solutions and seamless digital experiences",
    bio: "I am a passionate AI and Web Developer with a focus on creating innovative digital solutions. I specialize in building intelligent systems and seamless user experiences with precision and creativity.",
    email: "your@email.com",
    phone: "+1 (555) 123-4567",
    location: "Your City, Country",
    avatar: "/images/avatar.jpg", // Add your profile image
    resume: "/documents/resume.pdf" // Add your resume PDF
  },

  // Social Links
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername", 
    twitter: "https://twitter.com/yourusername",
    email: "Saugnik.Aich2023@iem.edu.in",
    website: "https://yourwebsite.com"
  },

  // Statistics for About section
  stats: [
    { number: "5+", label: "Years Experience", color: "text-blue-600" },
    { number: "50+", label: "Projects Completed", color: "text-emerald-600" },
    { number: "100%", label: "Client Satisfaction", color: "text-purple-600" },
    { number: "AI", label: "Specialization", color: "text-indigo-600" },
  ],

  // Skills
  skills: [
    {
      title: "Web Development",
      description: "Modern frameworks and technologies",
      progress: 90,
      color: "from-blue-500 to-cyan-500",
      technologies: ["React", "Next.js", "TypeScript", "Node.js"]
    },
    {
      title: "Machine Learning",
      description: "AI solutions and algorithms",
      progress: 85,
      color: "from-purple-500 to-pink-500",
      technologies: ["Python", "TensorFlow", "PyTorch", "Scikit-learn"]
    },
    {
      title: "Database Design",
      description: "Efficient data management",
      progress: 80,
      color: "from-green-500 to-emerald-500",
      technologies: ["PostgreSQL", "MongoDB", "Redis", "Firebase"]
    },
    {
      title: "Cloud Computing",
      description: "Scalable cloud solutions",
      progress: 75,
      color: "from-orange-500 to-red-500",
      technologies: ["AWS", "Azure", "Docker", "Kubernetes"]
    },
    {
      title: "Mobile Development",
      description: "Cross-platform applications",
      progress: 70,
      color: "from-indigo-500 to-blue-500",
      technologies: ["React Native", "Flutter", "iOS", "Android"]
    },
    {
      title: "UI/UX Design",
      description: "Beautiful user experiences",
      progress: 85,
      color: "from-pink-500 to-rose-500",
      technologies: ["Figma", "Adobe XD", "Sketch", "Tailwind CSS"]
    }
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: "Quantum AI Dashboard",
      description: "Advanced dashboard for AI model management with real-time analytics and performance monitoring.",
      category: "AI/ML",
      technologies: ["React", "Python", "TensorFlow", "FastAPI"],
      github: "https://github.com/yourusername/quantum-ai-dashboard",
      live: "https://quantum-ai-dashboard.vercel.app",
      image: "/images/projects/quantum-ai.jpg"
    },
    {
      id: 2,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with modern UI/UX, payment integration, and admin panel.",
      category: "Web Apps",
      technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com/yourusername/ecommerce-platform",
      live: "https://ecommerce-platform-demo.vercel.app",
      image: "/images/projects/ecommerce.jpg"
    },
    {
      id: 3,
      title: "Mobile Finance App",
      description: "Cross-platform mobile app for personal finance management with AI-powered insights.",
      category: "Mobile",
      technologies: ["React Native", "Firebase", "Redux", "Chart.js"],
      github: "https://github.com/yourusername/finance-app",
      live: "https://finance-app-demo.com",
      image: "/images/projects/finance-app.jpg"
    },
    {
      id: 4,
      title: "Data Visualization Tool",
      description: "Interactive data visualization platform for business analytics with real-time updates.",
      category: "Data Science",
      technologies: ["D3.js", "Python", "Flask", "PostgreSQL"],
      github: "https://github.com/yourusername/data-viz-tool",
      live: "https://data-viz-tool.herokuapp.com",
      image: "/images/projects/data-viz.jpg"
    },
    {
      id: 5,
      title: "Smart IoT Platform",
      description: "IoT management platform with AI-powered insights and predictive analytics.",
      category: "AI/ML",
      technologies: ["Vue.js", "Python", "AWS IoT", "TensorFlow"],
      github: "https://github.com/yourusername/iot-platform",
      live: "https://smart-iot-platform.aws.com",
      image: "/images/projects/iot-platform.jpg"
    },
    {
      id: 6,
      title: "Social Media Dashboard",
      description: "Comprehensive social media management and analytics tool with automated posting.",
      category: "Web Apps",
      technologies: ["React", "Express", "PostgreSQL", "OAuth"],
      github: "https://github.com/yourusername/social-dashboard",
      live: "https://social-dashboard-demo.netlify.app",
      image: "/images/projects/social-dashboard.jpg"
    }
  ],

  // Blog Posts
  blog: [
    {
      id: 1,
      title: "The Future of AI in Web Development",
      excerpt: "Exploring how artificial intelligence is revolutionizing the way we build web applications and creating new possibilities for developers.",
      date: "March 15, 2024",
      readTime: "5 min read",
      category: "AI & Tech",
      image: "/images/blog/ai-web-dev.jpg",
      url: "/blog/future-of-ai-web-development"
    },
    {
      id: 2,
      title: "Building Scalable Microservices with Node.js",
      excerpt: "Learn best practices for creating maintainable microservices architecture that can handle millions of requests.",
      date: "March 10, 2024",
      readTime: "8 min read",
      category: "Backend",
      image: "/images/blog/microservices.jpg",
      url: "/blog/scalable-microservices-nodejs"
    },
    {
      id: 3,
      title: "Mastering Responsive Design with Tailwind CSS",
      excerpt: "Advanced techniques for creating beautiful, responsive user interfaces that work perfectly on all devices.",
      date: "March 5, 2024",
      readTime: "6 min read",
      category: "Frontend",
      image: "/images/blog/tailwind-responsive.jpg",
      url: "/blog/responsive-design-tailwind-css"
    }
  ],

  // Work Experience
  experience: [
    {
      title: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      period: "2022 - Present",
      location: "Remote",
      description: "Leading development of AI-powered web applications and mentoring junior developers.",
      technologies: ["React", "Node.js", "Python", "AWS"]
    },
    {
      title: "AI/ML Engineer", 
      company: "DataSolutions Corp",
      period: "2020 - 2022",
      location: "San Francisco, CA",
      description: "Developed machine learning models for predictive analytics and automated decision making.",
      technologies: ["Python", "TensorFlow", "Scikit-learn", "Docker"]
    },
    {
      title: "Frontend Developer",
      company: "Creative Agency",
      period: "2019 - 2020",
      location: "New York, NY", 
      description: "Built responsive web applications and collaborated with design team on user experience.",
      technologies: ["React", "TypeScript", "SASS", "Figma"]
    }
  ],

  // Education
  education: [
    {
      degree: "Master of Science in Computer Science",
      school: "University of Technology",
      period: "2017 - 2019",
      location: "Boston, MA",
      gpa: "3.8/4.0"
    },
    {
      degree: "Bachelor of Science in Software Engineering",
      school: "State University",
      period: "2013 - 2017",
      location: "Austin, TX",
      gpa: "3.6/4.0"
    }
  ],

  // Certifications
  certifications: [
    "AWS Certified Solutions Architect",
    "Google Cloud Professional ML Engineer", 
    "MongoDB Certified Developer",
    "React Developer Certification"
  ]
};
