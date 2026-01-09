import React, { useState, useEffect } from "react";
import { Layout, Server, Database, Code, Award, ExternalLink } from "lucide-react";

const SkillCard = ({ skill, Icon, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div
      className={`group relative h-full transform transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      data-aos="zoom-in"
    >
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500" />

      {/* Card Content */}
      <div className="relative h-full p-6 rounded-2xl bg-gradient-to-br from-white to-blue-50/50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.1) 1px, transparent 0)',
            backgroundSize: '20px 20px'
          }} />
        </div>

        {/* Icon Container with Animation */}
        {Icon && (
          <div className="relative flex justify-center mb-6">
            {/* Outer Glow Ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl group-hover:scale-150 transition-transform duration-500" />
            </div>
            
            {/* Icon Background */}
            <div className="relative p-5 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              {/* Rotating Border Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 animate-spin-slow" style={{ padding: '2px' }}>
                <div className="w-full h-full rounded-2xl bg-white dark:bg-gray-900" />
              </div>
              
              <Icon 
                size={48} 
                className={`relative z-10 ${skill.color || "text-blue-600 dark:text-blue-400"} group-hover:scale-110 transition-transform duration-300`} 
              />
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-blue-500 rounded-full animate-float"
                  style={{
                    top: `${20 + i * 30}%`,
                    left: `${30 + i * 20}%`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Category Title */}
        <h3 className="relative text-xl font-bold text-center tracking-wide text-gray-800 dark:text-gray-100 mb-5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
          {skill.category}
        </h3>

        {/* Skills List */}
        <ul className="relative space-y-3">
          {skill.items.map((item, i) => (
            <li 
              key={item + i} 
              className="group/item flex items-center gap-3 text-gray-700 dark:text-gray-300 text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
            >
              {/* Animated Bullet */}
              <div className="relative">
                <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full block group-hover/item:scale-150 transition-transform duration-300" />
                <span className="absolute inset-0 w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full animate-ping opacity-0 group-hover/item:opacity-75" />
              </div>
              
              <span className="group-hover/item:translate-x-1 transition-transform duration-300">
                {item}
              </span>
            </li>
          ))}
        </ul>

        {/* Progress Bar at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div className="h-full w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-1000 ease-out" />
        </div>
      </div>
    </div>
  );
};

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  const iconMap = { Layout, Server, Database, Code };

  // Mock data for demonstration
  useEffect(() => {
    setTimeout(() => {
      setSkills([
        {
          category: "Frontend",
          icon: "Layout",
          color: "text-blue-600 dark:text-blue-400",
          items: ["React", "Tailwind CSS", "JavaScript", "HTML/CSS"]
        },
        {
          category: "Backend",
          icon: "Server",
          color: "text-green-600 dark:text-green-400",
          items: ["Node.js", "Express", "REST APIs", "JWT Auth"]
        },
        {
          category: "Database",
          icon: "Database",
          color: "text-purple-600 dark:text-purple-400",
          items: ["MongoDB", "MySQL", "Mongoose", "Database Design"]
        },
        {
          category: "Tools",
          icon: "Code",
          color: "text-orange-600 dark:text-orange-400",
          items: ["Git", "VS Code", "Postman", "npm/yarn"]
        }
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const certifications = [
    { 
      title: " Full Stack Development (MERN)",
      issuer: "EMC",
      icon: Code,
      color: "from-blue-500 to-cyan-500"
    },
    { 
      title: "Prompt Engineering",
      issuer: "EMC",
      icon: Award,
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-4" />
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto mt-6 text-lg">
            Tools & Technologies I Work With
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center gap-4" data-aos="fade-up">
            <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
            <p className="text-gray-500 animate-pulse">Loading skills...</p>
          </div>
        )}

        {/* Skills Grid */}
        {!loading && skills.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {skills.map((skill, i) => (
              <SkillCard 
                key={skill.category + i} 
                skill={skill} 
                Icon={iconMap[skill.icon]}
                index={i}
              />
            ))}
          </div>
        )}

        {/* Certifications Section */}
        <div data-aos="fade-up" className="mt-24">
          {/* Section Divider */}
          <div className="flex items-center gap-4 mb-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent" />
            <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
              <Award className="text-yellow-600" size={32} />
              Certifications
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent" />
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, i) => (
              <div
                key={i}
                data-aos="zoom-in"
                data-aos-delay={i * 150}
                className="group relative p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Gradient Background Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className="relative flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <cert.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                      <Award size={14} />
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                {/* Shine Effect */}
                <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent transform skew-x-12 group-hover:left-full transition-all duration-1000" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Skills;