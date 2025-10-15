import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'C/C++', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'JavaScript', level: 88 },
        { name: 'TypeScript', level: 80 },
        { name: 'Java', level: 75 },
        { name: 'SQL', level: 85 },
      ],
      icon: '💻'
    },
    {
      title: 'Web Development',
      skills: [
        { name: 'React.js', level: 85 },
        { name: 'Node.js', level: 82 },
        { name: 'Express.js', level: 80 },
        { name: 'MongoDB', level: 78 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'REST APIs', level: 83 },
      ],
      icon: '🌐'
    },
    {
      title: 'AI/ML & Tools',
      skills: [
        { name: 'Ollama & LLMs', level: 75 },
        { name: 'TensorFlow', level: 70 },
        { name: 'LangChain', level: 72 },
        { name: 'HuggingFace', level: 68 },
        { name: 'Git', level: 85 },
        { name: 'Docker', level: 70 },
      ],
      icon: '🤖'
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Skills & Technologies
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex}
              className="bg-gray-800 rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
            >
              <div className="text-3xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-bold text-white mb-6">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between text-sm text-gray-300 mb-2">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core CS Skills */}
        <div className="mt-12 bg-gray-800 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Core Computer Science</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              'Data Structures & Algorithms',
              'Object-Oriented Programming',
              'Database Management Systems',
              'Operating Systems',
              'Computer Networks',
              'System Design',
              'DevOps',
              'Software Engineering'
            ].map((skill, index) => (
              <div 
                key={index}
                className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-colors duration-300"
              >
                <span className="text-gray-300">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;