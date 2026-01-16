"use client"

import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, Github, Menu, X, ExternalLink, ChevronDown, Code, Briefcase, GraduationCap, Award } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const experiences = [
    {
      company: "dbqp Labs",
      role: "Sr. Front End Developer",
      period: "01/2025 – Present",
      location: "Rawalpindi, Pakistan",
      highlights: [
        "Lead enterprise-grade web applications with focus on scalability and performance",
        "Mentor junior developers and establish coding standards",
        "Drive innovation by exploring new technologies and frameworks"
      ]
    },
    {
      company: "Innovative Solutions",
      role: "Sr. Front End Developer",
      period: "06/2023 – 12/2024",
      location: "Islamabad, Pakistan",
      highlights: [
        "Led Frontend development team and managed daily standup meetings",
        "Architected scalable high-performance web applications",
        "Collaborated with design and backend teams"
      ]
    },
    {
      company: "TEO",
      role: "Sr. Software Engineer",
      period: "02/2022 – 05/2023",
      location: "Islamabad, Pakistan",
      highlights: [
        "Designed and implemented cross-platform frameworks",
        "Implemented advanced state management and optimized data fetching",
        "Received performance bonuses for high-quality results"
      ]
    },
    {
      company: "Shopdev",
      role: "Sr. Software Engineer",
      period: "02/2021 – 02/2022",
      location: "Lahore, Pakistan",
      highlights: [
        "Delivered scalable, high-performance solutions on high-impact projects",
        "Collaborated with international clients in live meetings",
        "Strong cross-functional team collaboration"
      ]
    }
  ];

  const projects = [
    {
      title: "CryptoAutos",
      description: "Innovative platform for purchasing cars and bikes using Bitcoin with full e-commerce functionality",
      tech: ["Next.js", "React.js", "Tailwind CSS"],
      role: "Lead Frontend Developer"
    },
    {
      title: "GoToko E-commerce",
      description: "End-to-end B2B digital commerce platform connecting manufacturers with traditional retailers",
      tech: ["Next.js", "TypeScript", "Material UI", "Bootstrap"],
      role: "Frontend Developer"
    },
    {
      title: "Medifusion",
      description: "Dynamic medical web application for doctors to manage appointments and patient medical history",
      tech: ["React.js", "JavaScript", "ReactStrap"],
      role: "Frontend Developer"
    },
    {
      title: "Alharam Travel",
      description: "Responsive travel website showcasing hotel listings, destinations, and booking forms",
      tech: ["React", "Bootstrap", "JavaScript"],
      role: "Frontend Developer"
    },
    {
      title: "Hajj & Umrah Packages",
      description: "Web application for browsing and booking religious travel packages with intuitive interface",
      tech: ["React.js", "Bootstrap", "JavaScript"],
      role: "Frontend Developer"
    }
  ];

  const skills = {
    "Frontend": ["React", "Next.js", "TypeScript", "JavaScript (ES6)", "HTML5", "Redux Toolkit"],
    "Styling": ["Tailwind CSS", "CSS3", "SCSS", "Bootstrap", "Material UI"],
    "Testing": ["React Testing Library", "Jest"],
    "Tools & Methods": ["Git", "Agile", "Scrum", "Code Reviews", "Figma/PSD to Code"],
    "Others": ["WordPress", "Vercel", "RESTful APIs"]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Tauqeer Taj
              </h1>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {['home', 'about', 'experience', 'projects', 'skills', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors capitalize ${
                      activeSection === item
                        ? 'bg-cyan-500 text-white'
                        : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-700"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {['home', 'about', 'experience', 'projects', 'skills', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-slate-700 hover:text-white capitalize"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center animate-fade-in">
            {/* Left Side - Content */}
            <div className="text-center md:text-left order-2 md:order-1">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Senior Frontend Engineer
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                React | Next.js | TypeScript | JavaScript
              </p>
              <p className="text-lg text-gray-400 mb-8">
                6 years of experience crafting scalable, high-performance web applications
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
                <a href="mailto:tauqeertaj@gmail.com" className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg transition-all transform hover:scale-105">
                  <Mail size={20} />
                  Get In Touch
                </a>
                <button onClick={() => scrollToSection('projects')} className="inline-flex items-center gap-2 border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white px-6 py-3 rounded-lg transition-all transform hover:scale-105">
                  <Code size={20} />
                  View Projects
                </button>
              </div>
              <div className="flex justify-center md:justify-start gap-6">
                <a href="mailto:tauqeertaj@gmail.com" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Mail size={24} />
                </a>
                <a href="tel:03155285774" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Phone size={24} />
                </a>
                <a href="https://linkedin.com/in/muhammad-tauqeer-taj-27a547a7" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>

            {/* Right Side - Profile Image */}
            <div className="flex justify-center md:justify-end order-1 md:order-2">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
                <img 
                  src="/images/profile.jpg" 
                  alt="Tauqeer Taj"
                  className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-slate-800 shadow-2xl"
                />
              </div>
            </div>
          </div>
          
          <div className="mt-16 animate-bounce text-center">
            <ChevronDown size={32} className="mx-auto text-cyan-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                <img 
                  src="/images/profile.jpg" 
                  alt="Tauqeer Taj"
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-slate-800"
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I am a results-driven Senior Frontend Engineer with <span className="text-cyan-400 font-semibold">6 years of experience</span> in building scalable, high-performance web applications.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                With expertise in <span className="text-cyan-400 font-semibold">Javascript, React.js, Next.js, TypeScript, Redux</span>, and modern UI frameworks, I specialize in crafting seamless user experiences and optimizing application performance.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                I thrive in agile environments, collaborating with cross-functional teams to deliver robust, maintainable, and visually engaging solutions.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Additionally, I have a strong background in <span className="text-cyan-400 font-semibold">team leadership and mentorship</span>, guiding developers through code reviews, best practices, and technical upskilling to drive team success.
              </p>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                <Briefcase className="text-cyan-400 mb-4" size={32} />
                <h3 className="text-3xl font-bold text-cyan-400 mb-2">6+</h3>
                <p className="text-gray-400">Years Experience</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                <Code className="text-cyan-400 mb-4" size={32} />
                <h3 className="text-3xl font-bold text-cyan-400 mb-2">50+</h3>
                <p className="text-gray-400">Projects Completed</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                <Award className="text-cyan-400 mb-4" size={32} />
                <h3 className="text-3xl font-bold text-cyan-400 mb-2">100%</h3>
                <p className="text-gray-400">Client Satisfaction</p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                <GraduationCap className="text-cyan-400 mb-4" size={32} />
                <h3 className="text-3xl font-bold text-cyan-400 mb-2">COMSATS</h3>
                <p className="text-gray-400">Software Engineering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen flex items-center py-20 px-4 bg-slate-800/30">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Work <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:transform hover:scale-[1.02]">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-cyan-400">{exp.role}</h3>
                    <p className="text-xl text-gray-300">{exp.company}</p>
                  </div>
                  <div className="text-gray-400 mt-2 md:mt-0 text-right">
                    <p>{exp.period}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-gray-300 flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:transform hover:scale-[1.05] group">
                <div className="flex items-start justify-between mb-4">
                  <Code className="text-cyan-400" size={32} />
                  <ExternalLink className="text-gray-400 group-hover:text-cyan-400 transition-colors" size={20} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-cyan-400 mb-3">{project.role}</p>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="text-xs bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full border border-cyan-500/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center py-20 px-4 bg-slate-800/30">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Technical <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items], index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, idx) => (
                    <span key={idx} className="text-sm bg-slate-700/50 text-gray-300 px-3 py-1 rounded-lg hover:bg-cyan-500/20 hover:text-cyan-400 transition-all">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-4xl mx-auto text-center w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href="mailto:tauqeertaj@gmail.com" className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:transform hover:scale-105 group">
              <Mail className="text-cyan-400 mx-auto mb-4 group-hover:animate-bounce" size={32} />
              <h3 className="font-semibold text-white mb-2">Email</h3>
              <p className="text-gray-400 text-sm">tauqeertaj@gmail.com</p>
            </a>
            <a href="tel:03155285774" className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:transform hover:scale-105 group">
              <Phone className="text-cyan-400 mx-auto mb-4 group-hover:animate-bounce" size={32} />
              <h3 className="font-semibold text-white mb-2">Phone</h3>
              <p className="text-gray-400 text-sm">03155285774</p>
            </a>
            <a href="https://linkedin.com/in/muhammad-tauqeer-taj-27a547a7" target="_blank" rel="noopener noreferrer" className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:transform hover:scale-105 group">
              <Linkedin className="text-cyan-400 mx-auto mb-4 group-hover:animate-bounce" size={32} />
              <h3 className="font-semibold text-white mb-2">LinkedIn</h3>
              <p className="text-gray-400 text-sm">Connect with me</p>
            </a>
          </div>
          <div className="text-gray-400 text-sm">
            <p>📍 Wah Cantt, Pakistan</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2025 Tauqeer Taj. Built with Next.js & Tailwind CSS</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}