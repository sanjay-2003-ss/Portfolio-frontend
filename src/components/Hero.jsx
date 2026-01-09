import React, { useEffect, useState } from 'react';
import { Mail, Github, ChevronDown } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState('');
  const fullText = 'Full Stack Developer • MERN Stack';

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 overflow-hidden"
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float top-[10%] left-[20%]" />
        <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float top-[60%] right-[10%]" />
        <div className="absolute w-80 h-80 bg-pink-500/15 rounded-full blur-3xl animate-float bottom-[20%] left-[50%]" />
      </div>

      {/* Mouse Parallax */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59,130,246,0.12) 0%, transparent 50%)`,
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center md:items-start gap-14 md:gap-24">

        {/* Profile Image */}
        <div className="relative animate-fadeUpSlow flex-shrink-0">
          <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 blur-xl opacity-40 animate-pulse" />
          <img
            src={profileImg}
            alt="Sanjay S"
            className="relative w-44 h-44 md:w-56 md:h-56 rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-2xl hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Text Content */}
        <div className="text-center md:text-left space-y-8">

          <h1 className="text-6xl md:text-7xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent bg-300% animate-gradient">
              SANJAY S
            </span>
          </h1>

          <div className="h-8">
            <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-300">
              {typedText}
              <span className="inline-block w-0.5 h-6 ml-1 bg-blue-600 animate-blink" />
            </p>
          </div>

          <p className="max-w-xl text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Building fast, responsive and scalable applications with strong UI flow.
            Focused on clean architecture, smooth UX and optimized performance.
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            {['React', 'Node.js', 'MongoDB', 'Express'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 text-sm font-medium bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full hover:scale-110 transition-transform"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-5">

            {/* Resume */}
            <a
              href="/SANJAY S Resume (MERN-1).pdf"
              download
              className="group relative flex items-center px-8 py-4 text-lg font-semibold rounded-xl border-2 border-blue-600 text-blue-600 overflow-hidden transition-all hover:scale-105"
            >
              <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 group-hover:text-white transition-colors">
                Download Resume
              </span>
            </a>

            {/* Contact */}
            <a
              href="mailto:ssanjaysuresh2003@gmail.com"
              className="flex items-center gap-2 px-8 py-4 text-white text-lg font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 transition"
            >
              <Mail size={22} />
              Contact Me
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/sanjay-2003-ss"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 text-lg font-semibold border-2 border-gray-800 dark:border-gray-300 rounded-xl hover:scale-105 transition"
            >
              <Github size={22} />
              GitHub
            </a>
          </div>
        </div>
      </div>


      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-600 dark:text-gray-300 hover:text-blue-600 transition"
      >
        <ChevronDown size={44} className="animate-bounce" />
      </button>

      <style jsx>{`
        @keyframes float {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(20px,-30px); }
        }
        @keyframes gradient {
          0%,100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes blink {
          0%,100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-float {
          animation: float 15s ease-in-out infinite;
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
        .bg-300\\% {
          background-size: 300% 300%;
        }
      `}</style>
    </section>
  );
};

export default Hero;
