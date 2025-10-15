import React, { useState } from 'react';
import stock from '../assets/stock.png';
import AISW from '../assets/AISW.png';
import SLA from '../assets/SLA.png';
import penta from '../assets/penta.png';
const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      title: 'StockTrackPro – Stock Analysis Platform',
      description: 'A comprehensive stock analysis platform with real-time data, chart visualization, and AI-powered insights for informed investment decisions.',
      technologies: ['React.js', 'Tailwind', 'Chart.js', 'MERN', 'LLM', 'AngelOne API'],
      github: 'https://github.com/onkarbhojane/StockTrackPro',
      live: 'https://stock-track-pro-xi.vercel.app/',
      category: 'Full Stack',
      image: stock
    },
    {
      title: 'AI Script Writer - Content Generation Tool',
      description: 'AI-powered script writing tool that generates professional scripts for videos, podcasts, and presentations with contextual understanding.',
      technologies: ['React.js', 'OpenAI API', 'Node.js', 'MongoDB', 'Tailwind',"LLM","chatbot","AI-Agent"],
      github: 'https://github.com/onkarbhojane/AI-Script-Writter',
      live: 'https://ai-script-writter-website.vercel.app/',
      category: 'AI/ML',
      image: AISW
    },
    {
      title: 'SmartLearnAI - Personalized Learning Platform',
      description: 'Transform your study sessions with AI-driven quizzes, intelligent chatbot assistance, and RAG-powered answers from your coursebooks.',
      technologies: ['React', 'Node.js', 'MongoDB', 'AI/ML',"LLM","RAG","chatbot"],
      github: 'https://github.com/onkarbhojane/SmartLearnAI',
      live: 'https://smart-revision-umber.vercel.app/',
      category: 'Full Stack',
      image: SLA
    },
    {
      title: 'Penta - Multi-purpose Productivity Suite',
      description: 'An end-to-end full-stack financial analytics dashboard that enables authenticated users to visualize, search, filter, and export transaction data. Built with React (TypeScript), Node.js, MongoDB, and JWT-based authentication.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Socket.io'],
      github: 'https://github.com/onkarbhojane/Penta',
      live: 'https://penta-wine.vercel.app',
      category: 'Full Stack',
      image: penta
    },
    {
      title: 'Apla Udyog - Business Platform',
      description: 'Business management platform with enterprise features and workflow automation capabilities.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'REST API'],
      github: 'https://github.com/onkarbhojane/Apla-Udyog',
      live: null,
      category: 'Mobile'
    },
    {
      title: 'PromptPilot — AI Task Automation',
      description: 'AI agent that interprets natural language commands to automate workflows across terminal, browser, and WhatsApp.',
      technologies: ['JavaScript', 'Ollama', 'DeepSeek R1', 'Twilio', 'WhatsApp Web.js'],
      github: 'https://github.com/onkarbhojane/PromptPilot',
      live: null,
      category: 'AI/ML'
    },
    {
      title: 'AI Study Planner – Learning Assistant',
      description: 'Cross-platform mobile app that generates personalized study plans using Google Gemini AI.',
      technologies: ['React Native', 'Expo', 'Google Gemini AI', 'Firebase'],
      github: 'https://github.com/onkarbhojane/AI-Study-Planner',
      live: null,
      category: 'Mobile'
    },
    {
      title: 'EVoting System - Blockchain',
      description: 'Authentication-based e-voting system using blockchain technology for secure and transparent elections.',
      technologies: ['Blockchain', 'Node.js', 'MongoDB', 'Cryptography'],
      github: 'https://github.com/onkarbhojane/Authentication-Based-EVoting-System-Using-Blockchain',
      live: null,
      category: 'Mobile'
    },
  ];

  const categories = ['All', 'Full Stack', 'AI/ML', 'Mobile', 'Backend'];

  // Sort projects: ones with images first
  const sortedProjects = [...projects].sort((a, b) => {
    if (a.image && !b.image) return -1;
    if (!a.image && b.image) return 1;
    return 0;
  });

  const filteredProjects = activeFilter === 'All' 
    ? sortedProjects 
    : sortedProjects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            My Projects
          </span>
        </h2>
        <p className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto">
          A collection of my work spanning full-stack development, AI/ML applications, and mobile solutions
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 border-2 ${
                activeFilter === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white border-transparent shadow-lg shadow-blue-500/25'
                  : 'bg-transparent text-gray-300 border-gray-600 hover:border-purple-500 hover:text-white hover:shadow-lg hover:shadow-purple-500/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={index}
              className="bg-gray-800/50 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 hover:shadow-2xl group border border-gray-700 backdrop-blur-sm"
            >
              {/* Project Image */}
              <div className="h-48 relative overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                {project.image ? (
                  <>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/10 to-purple-600/10">
                    <div className="text-4xl text-gray-400">🚀</div>
                  </div>
                )}
                
                {/* Live Demo Badge */}
                {project.live && (
                  <div className="absolute top-4 left-4 bg-green-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="w-2 h-2 bg-gray-900 rounded-full animate-pulse"></span>
                    Live Demo
                  </div>
                )}
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="bg-gray-700/80 text-gray-300 text-xs px-3 py-1.5 rounded-full border border-gray-600 hover:border-purple-500 hover:text-white transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 pt-4 border-t border-gray-700">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-105 group/github"
                  >
                    <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center group-hover/github:bg-gray-600 transition-colors duration-300 mr-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </div>
                    Code
                  </a>
                  {project.live && (
                    <a 
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-105 group/live"
                    >
                      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg flex items-center justify-center group-hover/live:from-green-400 group-hover/live:to-cyan-400 transition-all duration-300 mr-2">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Want to see more?
            </h3>
            <p className="text-gray-400 mb-6">
              Explore all my projects, contributions, and open-source work on GitHub
            </p>
            <a 
              href="https://github.com/onkarbhojane"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg shadow-blue-500/25"
            >
              <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Explore My GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;