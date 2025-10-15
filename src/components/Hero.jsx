import React from 'react';
import photo from '../assets/Onkar_Bhojane.jpg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>
      <div className="container mx-auto px-6 text-center relative z-10 mt-8">
        {/* Profile Image */}
        <div className="w-48 h-48 mx-auto mb-8 rounded-full border-4 border-purple-500 overflow-hidden shadow-2xl relative">
          <img 
            src={photo} 
            alt="Onkar Bhojane"
            className="w-full h-full object-cover"
          />
          {/* Online Status Indicator */}
          <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900 animate-pulse"></div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Onkar Bhojane
          </span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
          Full Stack Developer & AI Enthusiast
        </h2>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          Passionate about building innovative solutions using MERN Stack, AI/ML, and cutting-edge technologies. 
          Currently pursuing B.Tech in Information Technology at VIT Pune with CGPA 8.47.
        </p>

        {/* Academic Highlights */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-full px-4 py-2 border border-green-500/30 hover:border-green-400 transition-all duration-300 hover:scale-105">
            <span className="text-green-400 font-semibold">MHT CET: 98.79%</span>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-full px-4 py-2 border border-green-500/30 hover:border-green-400 transition-all duration-300 hover:scale-105">
            <span className="text-green-400 font-semibold">JEE Main: 94%</span>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-full px-4 py-2 border border-blue-500/30 hover:border-blue-400 transition-all duration-300 hover:scale-105">
            <span className="text-blue-400 font-semibold">LeetCode: 1618</span>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-full px-4 py-2 border border-purple-500/30 hover:border-purple-400 transition-all duration-300 hover:scale-105">
            <span className="text-purple-400 font-semibold">CodeChef: 3★</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#projects"
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-blue-500/25"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mt-8">
          <a 
            href="https://github.com/onkarbhojane" 
            className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
          <a 
            href="https://linkedin.com/in/onkar-bhojane" 
            className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          <a 
            href="https://leetcode.com/u/onkarbhojane" 
            className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a1.14 1.14 0 0 0-.015 1.606l3.854 4.126 5.406 5.788a1.374 1.374 0 0 0 1.922 0l5.406-5.788 3.854-4.126a1.14 1.14 0 0 0-.015-1.606l-3.854-4.126-5.406-5.788A1.374 1.374 0 0 0 13.483 0zm-2.866 12.841a1.2 1.2 0 0 1-1.697 0l-2.55-2.55a1.2 1.2 0 0 1 0-1.698l2.55-2.55a1.2 1.2 0 0 1 1.697 0l2.55 2.55a1.2 1.2 0 0 1 0 1.698l-2.55 2.55z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>

      {/* Add custom CSS for marquee animation */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;