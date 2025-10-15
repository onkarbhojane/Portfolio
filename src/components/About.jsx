import React from 'react';

const About = () => {
  const stats = [
    { number: '1000+', label: 'Problems Solved' },
    { number: '3', label: 'CodeChef Stars' },
    { number: '1618', label: 'LeetCode Rating' },
    { number: '8.47', label: 'CGPA' },
  ];

  const timeline = [
    {
      year: '2019',
      title: 'SSC (10th Grade)',
      institution: 'Secondary School Certificate',
      percentage: '88.80%',
      description: 'Completed secondary education with outstanding academic performance',
      icon: '🎓',
      color: 'blue'
    },
    {
      year: '2021',
      title: 'HSC (12th Grade)',
      institution: 'N.R. Science College, Indapur',
      percentage: '84.17%',
      description: 'Specialized in Science stream with focus on Mathematics and Computer Science',
      icon: '🔬',
      color: 'green'
    },
    {
      year: '2022',
      title: 'Engineering Entrance',
      institution: 'MHT CET & JEE Main',
      percentage: '98.79% & 94%',
      description: 'Excelled in national and state level engineering entrance examinations',
      icon: '⚡',
      color: 'purple'
    },
    {
      year: '2022-Present',
      title: 'B.Tech in IT',
      institution: 'Vishwakarma Institute of Technology, Pune',
      percentage: 'CGPA: 8.47',
      description: 'Pursuing Bachelor of Technology with focus on Full Stack Development and AI/ML',
      icon: '💻',
      color: 'orange'
    }
  ];

  const getColorClass = (color) => {
    const colorMap = {
      blue: 'from-blue-500 to-blue-600',
      green: 'from-green-500 to-green-600',
      purple: 'from-purple-500 to-purple-600',
      orange: 'from-orange-500 to-orange-600'
    };
    return colorMap[color] || 'from-blue-500 to-purple-600';
  };

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white">Hello! I'm Onkar Bhojane</h3>
            <div className="space-y-4 text-gray-300">
              <p>
                I'm a passionate Full Stack Developer and AI enthusiast currently pursuing my 
                Bachelor of Technology in Information Technology at Vishwakarma Institute of Technology, Pune.
              </p>
              <p>
                With a strong foundation in Computer Science fundamentals and hands-on experience in 
                modern web technologies, I specialize in building scalable applications using the MERN stack 
                and implementing AI/ML solutions.
              </p>
              <p>
                My journey in technology started with competitive programming, where I've solved 1000+ problems 
                across various platforms and achieved a 3-star rating on CodeChef. This problem-solving 
                mindset helps me tackle complex development challenges effectively.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source 
                projects, or working on innovative solutions that bridge the gap between AI and practical applications.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-gray-700 rounded-lg p-6 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
              >
                <div className="text-3xl font-bold text-blue-400 mb-2">{stat.number}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-16 text-white">
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Academic Journey
            </span>
          </h3>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-500 to-purple-600 h-full hidden md:block"></div>
            
            {/* Timeline items */}
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div 
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} mb-8 md:mb-0`}>
                    <div className="bg-gray-700 rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                      <div className="flex items-start space-x-4">
                        <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${getColorClass(item.color)} rounded-full flex items-center justify-center text-white text-lg`}>
                          {item.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="inline-block px-3 py-1 bg-gray-600 text-blue-400 text-sm font-semibold rounded-full">
                              {item.year}
                            </span>
                            <span className="text-green-400 font-bold text-lg">
                              {item.percentage}
                            </span>
                          </div>
                          <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                          <p className="text-gray-300 font-medium mb-2">{item.institution}</p>
                          <p className="text-gray-400 text-sm">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-4 border-gray-900 z-10 hidden md:block"></div>

                  {/* Year marker for mobile */}
                  <div className="md:hidden w-full text-center mb-4">
                    <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-full">
                      {item.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Current Focus */}
        <div className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Current Focus</h3>
          <div className="grid md:grid-cols-3 gap-6 text-blue-100">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-2xl mb-2">🚀</div>
              <h4 className="font-bold mb-2">Full Stack Development</h4>
              <p className="text-sm">Building scalable applications with MERN stack and modern frameworks</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-2xl mb-2">🤖</div>
              <h4 className="font-bold mb-2">AI/ML Integration</h4>
              <p className="text-sm">Implementing intelligent solutions with LLMs and machine learning</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-2xl mb-2">⚡</div>
              <h4 className="font-bold mb-2">Competitive Programming</h4>
              <p className="text-sm">Solving complex problems and participating in coding competitions</p>
            </div>
          </div>
        </div>

        {/* Skills Preview */}
        <div className="mt-12 bg-gray-700 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Technical Progression</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { skill: 'Data Structures', level: 'Advanced' },
              { skill: 'Algorithms', level: 'Advanced' },
              { skill: 'Web Development', level: 'Intermediate' },
              { skill: 'AI/ML', level: 'Intermediate' },
              { skill: 'Database Systems', level: 'Intermediate' },
              { skill: 'System Design', level: 'Beginner' },
              { skill: 'DevOps', level: 'Beginner' },
              { skill: 'Cloud Computing', level: 'Beginner' }
            ].map((item, index) => (
              <div 
                key={index}
                className="bg-gray-600 rounded-lg p-4 hover:bg-gray-500 transition-colors duration-300"
              >
                <div className="text-white font-semibold mb-2">{item.skill}</div>
                <div className={`text-sm font-medium ${
                  item.level === 'Advanced' ? 'text-green-400' :
                  item.level === 'Intermediate' ? 'text-yellow-400' : 'text-blue-400'
                }`}>
                  {item.level}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;