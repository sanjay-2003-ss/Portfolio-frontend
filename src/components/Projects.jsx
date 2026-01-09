import React, { useState } from "react";
import { Github, ChevronLeft, ChevronRight } from "lucide-react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "Nostra E-Commerce Website",
      description:
        "Responsive e-commerce website built using HTML, Tailwind CSS, and JavaScript.",
      technologies: ["HTML5", "Tailwind CSS", "JavaScript"],
      highlights: [
        "Responsive shopping UI",
        "Product listing layout",
        "Interactive UI with JavaScript",
      ],
      githubUrl:
        "https://github.com/sanjay-2003-ss/Nostra_E-Commerce_Website",
      liveUrl: "https://sanjay-2003-ss.github.io/Nostra_E-Commerce_Website/",
      date: "Sep 2025",
    },
    {
      title: "Bulk Mail Application",
      description:
        "A MERN stack email automation system with secure authentication and admin controls.",
      technologies: ["React.js", "Node.js", "Express", "Firebase Auth"],
      highlights: [
        "Bulk email processing",
        "Admin panel",
        "Secure authentication flow",
      ],
      githubUrl: "https://github.com/sanjay-2003-ss/bulkmail-frontend",
      liveUrl: "https://bulkmail-frontend-lemon-five.vercel.app",
      date: "Oct 2025",
      featured: true,
    },
    {
      title: "Weather App",
      description:
        "A responsive weather application built with React and OpenWeatherMap API.",
      technologies: ["React.js", "Axios", "Tailwind CSS"],
      highlights: [
        "Real-time weather data",
        "Optimized API calls",
        "Search by city",
      ],
      githubUrl: "https://github.com/sanjay-2003-ss/Weather-Report",
      liveUrl: "https://weather-report-beryl.vercel.app",
      date: "Oct 2025",
    },
    {
      title: "Task Management App",
      description:
        "A productivity-focused task management app using Firebase Firestore.",
      technologies: ["React.js", "Firestore", "Tailwind CSS"],
      highlights: [
        "Realtime data sync",
        "Clean UI flow",
        "Performance optimized",
      ],
      githubUrl: "https://github.com/sanjay-2003-ss/Task-Management",
      liveUrl: "https://task-management-blue-mu.vercel.app",
      date: "Sep 2025",
    },
  ];

  // Featured project first
  const sortedProjects = [
    ...projects.filter((p) => p.featured),
    ...projects.filter((p) => !p.featured),
  ];

  // Pagination
  const ITEMS_PER_PAGE = 3;
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.ceil(sortedProjects.length / ITEMS_PER_PAGE);

  const currentProjects = sortedProjects.slice(
    currentPage * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Projects
        </h2>
        <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg">
          A selection of projects that showcase my practical skills
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentProjects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-6 mt-14">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 0))}
            disabled={currentPage === 0}
            className="p-3 rounded-full border disabled:opacity-40"
          >
            <ChevronLeft />
          </button>

          <span className="text-sm text-gray-600 dark:text-gray-400">
            Page {currentPage + 1} of {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages - 1))
            }
            disabled={currentPage === totalPages - 1}
            className="p-3 rounded-full border disabled:opacity-40"
          >
            <ChevronRight />
          </button>
        </div>
      )}

      {/* GitHub CTA */}
      <div className="text-center mt-12">
        <a
          href="https://github.com/sanjay-2003-ss"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-7 py-3 text-lg font-semibold rounded-xl bg-gray-900 text-white hover:bg-gray-800 transition"
        >
          <Github size={20} />
          View More on GitHub
        </a>
      </div>
    </section>
  );
};

export default Projects;
