import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const navItems = ["home", "about", "projects", "skills", "contact"];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = navItems;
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

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(!isDark);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-lg border-b border-gray-200/60 dark:border-gray-700/60"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between py-5 px-6">
          
          {/* Logo with Animation */}
          <button
            onClick={() => scrollToSection('home')}
            className="group relative text-2xl font-black tracking-wider cursor-pointer select-none"
          >
            <span className="relative z-10 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300">
              SS
            </span>
            <div className="absolute inset-0 bg-blue-500/10 rounded-lg blur-lg scale-0 group-hover:scale-100 transition-transform duration-300" />
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item, i) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`relative px-5 py-2.5 capitalize text-base font-semibold rounded-xl transition-all duration-300
                  ${
                    activeSection === item
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                  }`}
              >
                {/* Active Indicator Background */}
                {activeSection === item && (
                  <div className="absolute inset-0 bg-blue-500/10 rounded-xl animate-fadeIn" />
                )}
                
                <span className="relative z-10">{item}</span>
                
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </button>
            ))}
          </div>

          {/* Desktop Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 group"
          >
            <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300 rotate-0 dark:-rotate-90 scale-100 dark:scale-0 transition-all duration-500 absolute" />
            <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300 rotate-90 dark:rotate-0 scale-0 dark:scale-100 transition-all duration-500 absolute" />
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="relative w-6 h-6">
              <Menu 
                className={`absolute inset-0 text-gray-800 dark:text-gray-100 transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-90 scale-0' : 'rotate-0 scale-100'
                }`} 
                size={24} 
              />
              <X 
                className={`absolute inset-0 text-gray-800 dark:text-gray-100 transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-0 scale-100' : '-rotate-90 scale-0'
                }`} 
                size={24} 
              />
            </div>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-gray-200 dark:border-gray-700 shadow-lg">
            <div className="flex flex-col gap-1 py-4 px-6">
              {navItems.map((item, i) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  style={{ animationDelay: `${i * 50}ms` }}
                  className={`text-left px-4 py-3 rounded-xl capitalize text-base font-semibold transition-all duration-300 animate-slideIn
                    ${
                      activeSection === item
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                        : "text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                >
                  {item}
                </button>
              ))}

              {/* Mobile Theme Toggle */}
              <button
                onClick={() => {
                  toggleTheme();
                  setMobileMenuOpen(false);
                }}
                className="mt-3 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 flex items-center gap-2"
              >
                <Sun className="w-4 h-4 dark:hidden" />
                <Moon className="w-4 h-4 hidden dark:block" />
                Toggle Theme
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Floating Theme Button */}
      <button
        onClick={toggleTheme}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl hover:shadow-blue-500/50 hover:scale-110 active:scale-95 transition-all duration-300 z-50 flex items-center justify-center group"
      >
        <div className="relative w-6 h-6">
          <Sun className="absolute inset-0 rotate-0 dark:-rotate-90 scale-100 dark:scale-0 transition-all duration-500" size={24} />
          <Moon className="absolute inset-0 rotate-90 dark:rotate-0 scale-0 dark:scale-100 transition-all duration-500" size={24} />
        </div>
        
        {/* Pulse Effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-ping opacity-20" />
      </button>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Navbar;