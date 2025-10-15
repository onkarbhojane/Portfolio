import React from 'react';

const Contact = () => {
  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'onkar.bhojane22@vit.edu',
      href: 'mailto:onkar.bhojane22@vit.edu',
      color: 'from-red-500 to-pink-600'
    },
    {
      icon: '📱',
      label: 'Phone',
      value: '+91 9623558775',
      href: 'tel:+919623558775',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'onkar-bhojane',
      href: 'https://linkedin.com/in/onkar-bhojane',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: '🐙',
      label: 'GitHub',
      value: 'onkarbhojane',
      href: 'https://github.com/onkarbhojane',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      icon: '📸',
      label: 'Instagram',
      value: 'onkar_bhojane',
      href: 'https://instagram.com/onkar_bhojane',
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: '💻',
      label: 'LeetCode',
      value: 'onkarbhojane',
      href: 'https://leetcode.com/u/onkarbhojane',
      color: 'from-yellow-500 to-orange-600'
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      href: 'https://github.com/onkarbhojane',
      color: 'hover:bg-gray-700 border-gray-600'
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      href: 'https://linkedin.com/in/onkar-bhojane',
      color: 'hover:bg-blue-600 border-blue-500'
    },
    {
      name: 'Instagram',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      href: 'https://instagram.com/onkar_bhojane',
      color: 'hover:bg-pink-600 border-pink-500'
    },
    {
      name: 'LeetCode',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a1.14 1.14 0 0 0-.015 1.606l3.854 4.126 5.406 5.788a1.374 1.374 0 0 0 1.922 0l5.406-5.788 3.854-4.126a1.14 1.14 0 0 0-.015-1.606l-3.854-4.126-5.406-5.788A1.374 1.374 0 0 0 13.483 0zm-2.866 12.841a1.2 1.2 0 0 1-1.697 0l-2.55-2.55a1.2 1.2 0 0 1 0-1.698l2.55-2.55a1.2 1.2 0 0 1 1.697 0l2.55 2.55a1.2 1.2 0 0 1 0 1.698l-2.55 2.55z"/>
        </svg>
      ),
      href: 'https://leetcode.com/u/onkarbhojane',
      color: 'hover:bg-yellow-600 border-yellow-500'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Let's Connect
          </span>
        </h2>
        <p className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto">
          Feel free to reach out for collaborations, opportunities, or just to say hello!
        </p>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold text-white mb-4">Get In Touch</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm always excited to connect with fellow developers, discuss innovative projects, 
                and explore new opportunities in the tech world. Whether you have a project in mind, 
                want to collaborate, or just want to chat about technology, I'd love to hear from you!
              </p>
            </div>

            {/* Contact Cards */}
            <div className="grid md:grid-cols-2 gap-4">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : '_self'}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : ''}
                  className={`group p-4 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-transparent hover:bg-gradient-to-r ${item.color} transition-all duration-500 transform hover:scale-105 hover:shadow-2xl`}
                >
                  <div className="flex items-center">
                    <div className="text-2xl mr-4 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-400 text-sm font-medium">{item.label}</div>
                      <div className="text-white font-semibold truncate">{item.value}</div>
                    </div>
                    <div className="text-gray-400 group-hover:text-white transition-colors duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h4 className="text-xl font-bold text-white mb-4 text-center">Follow Me</h4>
              <div className="flex justify-center space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 border rounded-xl text-gray-300 hover:text-white transition-all duration-300 transform hover:scale-110 ${social.color}`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Info Cards */}
          <div className="space-y-6">
            {/* Current Status */}
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-600/10 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-3"></div>
                <h3 className="text-xl font-bold text-white">Current Status</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <span className="mr-3">🚀</span>
                  <span>Learning Golang & System Design</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="mr-3">💼</span>
                  <span>Open to Full-time Opportunities</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="mr-3">🎯</span>
                  <span>Available for Internships</span>
                </div>
              </div>
            </div>

            {/* Coding Profiles */}
            <div className="bg-gradient-to-br from-yellow-500/10 to-orange-600/10 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/20">
              <h3 className="text-xl font-bold text-white mb-4">💻 Coding Profiles</h3>
              <div className="space-y-3">
                <a 
                  href="https://leetcode.com/u/onkarbhojane" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors duration-300 group"
                >
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-3">⚡</span>
                    <span className="text-gray-300 group-hover:text-white">LeetCode</span>
                  </div>
                  <span className="font-bold text-yellow-400">1618 Problems</span>
                </a>
                <a 
                  href="https://www.codechef.com/users/onkar_2805" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors duration-300 group"
                >
                  <div className="flex items-center">
                    <span className="text-red-500 mr-3">⭐</span>
                    <span className="text-gray-300 group-hover:text-white">CodeChef</span>
                  </div>
                  <span className="font-bold text-red-400">3★ Coder</span>
                </a>
              </div>
            </div>

            {/* Quick Response */}
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-white mb-2">Quick Response</h3>
              <p className="text-gray-300 mb-4">
                I typically respond within a few hours. Let's start a conversation!
              </p>
              <a 
                href="mailto:onkar.bhojane22@vit.edu"
                className="inline-flex items-center bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <span>Send Email</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;