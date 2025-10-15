import React from 'react';

const Achievements = () => {
  const achievements = [
    {
      title: 'Research Publication',
      description: 'Published research paper titled "Exploring the Frontiers of Blockchain and Web Technologies for a Dynamic Digital Future" at the 2nd International Conference on Initiatives in Computing and Informatics (ICIIC 2024).',
      icon: '📚',
      type: 'academic'
    },
    {
      title: 'Competitive Programming',
      description: 'Achieved 3-star rating on CodeChef; ranked 328 globally in Starters 167 (Top 3.4%). Solved 750+ coding problems across LeetCode and GeeksforGeeks.',
      icon: '⚡',
      type: 'coding'
    },
    {
      title: 'Engineering Entrance Excellence',
      description: 'Secured 98.79 percentile in MHT CET 2022 and 94% in JEE Main 2022, demonstrating strong foundation in Mathematics and Science.',
      icon: '🎯',
      type: 'academic'
    },
    {
      title: 'Academic Consistency',
      description: 'Maintained excellent academic record throughout: SSC (88.80%), HSC (84.17%), and current CGPA of 8.47 at VIT Pune.',
      icon: '🏆',
      type: 'academic'
    },
    {
      title: 'Professional Certification',
      description: 'Earned IBM certification in DevOps and Software Engineering, validating expertise in modern software development practices.',
      icon: '📜',
      type: 'professional'
    },
    {
      title: 'Leadership Role',
      description: 'Competitive Programming Head at GedIT – Conducted DSA workshops for 100+ students in Java, C++ & Python.',
      icon: '👨‍🏫',
      type: 'leadership'
    }
  ];

  const codingStats = [
    { platform: 'LeetCode', problems: '750+', rating: '1618', level: 'Top 15%' },
    { platform: 'CodeChef', problems: '200+', rating: '3 Stars', level: 'Competitive' },
    { platform: 'GeeksforGeeks', problems: '100+', rating: 'Shradha Khapra Sheet', level: 'Completed' }
  ];

  const academicMilestones = [
    { exam: 'MHT CET 2022', score: '98.79%', type: 'Percentile', color: 'text-green-400' },
    { exam: 'JEE Main 2022', score: '94%', type: 'Percentage', color: 'text-green-400' },
    { exam: 'HSC 2021', score: '84.17%', type: 'Percentage', color: 'text-blue-400' },
    { exam: 'SSC 2019', score: '88.80%', type: 'Percentage', color: 'text-blue-400' }
  ];

  return (
    <section id="achievements" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Achievements & Certifications
          </span>
        </h2>

        {/* Main Achievements */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <div 
              key={index}
              className="bg-gray-800 rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
            >
              <div className="text-3xl mb-4">{achievement.icon}</div>
              <h3 className="text-xl font-bold text-white mb-4">{achievement.title}</h3>
              <p className="text-gray-300 leading-relaxed text-sm">{achievement.description}</p>
            </div>
          ))}
        </div>

        {/* Academic Performance */}
        <div className="bg-gray-800 rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Academic Excellence</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {academicMilestones.map((milestone, index) => (
              <div 
                key={index}
                className="bg-gray-700 rounded-xl p-6 text-center hover:bg-gray-600 transition-colors duration-300"
              >
                <h4 className="text-lg font-bold text-white mb-3">{milestone.exam}</h4>
                <div className={`text-2xl font-bold ${milestone.color} mb-2`}>{milestone.score}</div>
                <div className="text-gray-400 text-sm">{milestone.type}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Coding Statistics */}
        <div className="bg-gray-800 rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Coding Statistics</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {codingStats.map((stat, index) => (
              <div 
                key={index}
                className="bg-gray-700 rounded-xl p-6 text-center hover:bg-gray-600 transition-colors duration-300"
              >
                <h4 className="text-lg font-bold text-white mb-4">{stat.platform}</h4>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-blue-400">{stat.problems}</div>
                  <div className="text-gray-300">Problems Solved</div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="text-lg font-semibold text-purple-400">{stat.rating}</div>
                  <div className="text-gray-400 text-sm">{stat.level}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Extracurricular */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Extracurricular Activities</h3>
          <p className="text-blue-100 text-lg">
            As Competitive Programming Head at GedIT, I conducted comprehensive DSA workshops for 100+ students, 
            covering Java, C++, and Python programming with hands-on problem-solving sessions and competitive programming strategies.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Achievements;