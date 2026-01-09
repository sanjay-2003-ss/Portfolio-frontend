import React, { useState, useEffect } from "react";
import { Phone, MapPin, Award, Code2, Zap } from "lucide-react";

const StatCard = ({ stat, index }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById(`stat-${index}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [index]);

  useEffect(() => {
    if (!isVisible) return;

    const target = parseFloat(stat.value);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, stat.value]);

  return (
    <div
      id={`stat-${index}`}
      className="group relative flex flex-col items-center justify-center px-7 py-8 rounded-2xl bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
    >
      <h3 className="text-5xl font-black bg-blue-600 bg-clip-text text-transparent">
        {stat.value.includes(".")
          ? count.toFixed(1)
          : stat.value.includes("+")
          ? Math.floor(count) + "+"
          : Math.floor(count)}
      </h3>

      <p className="mt-3 text-gray-700 dark:text-gray-300 font-semibold text-center">
        {stat.label}
      </p>
    </div>
  );
};

const About = () => {
  const stats = [
    { label: "Projects Completed", value: "3+" },
    { label: "Tech Stack Used", value: "12+" },
    { label: "Certifications", value: "2" },
    { label: "CGPA", value: "7.9" }
  ];

  const highlights = [
    { icon: Code2, text: "Clean & Scalable Code", color: "text-blue-600" },
    { icon: Zap, text: "Fast Performance", color: "text-purple-600" },
    { icon: Award, text: "Best Practices", color: "text-pink-600" }
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                I am a motivated Full Stack Developer who builds{" "}
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  scalable, responsive, and clean web applications
                </span>
                . I enjoy solving real-world problems through code and turning UI
                ideas into reliable, user-friendly interfaces.
              </p>

              <p className="mt-4 text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                I completed{" "}
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  B.E. Electrical and Electronics Engineering
                </span>{" "}
                at Kangeyam Institute of Technology with a{" "}
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  CGPA of 7.9
                </span>
                .
              </p>

              <p className="mt-4 text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                I am currently looking for entry-level Full Stack or Frontend
                Developer opportunities where I can learn, contribute, and grow
                with a team.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-6">
                {highlights.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:scale-105 transition-transform"
                  >
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                    <span className="text-xs text-center text-gray-600 dark:text-gray-400 font-medium">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+918825675690"
                className="flex items-center gap-3 px-5 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-lg transition"
              >
                <Phone className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  +91 8825675690
                </span>
              </a>

              <div className="flex items-center gap-3 px-5 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl">
                <MapPin className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Tiruppur, Tamil Nadu
                </span>
              </div>
            </div>
          </div>

          {/* Right Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <StatCard key={stat.label + i} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
