import React from "react";
import { ExternalLink, Github, Calendar, TrendingUp } from "lucide-react";

const ProjectCard = ({ project, index }) => {
  return (
    <div
      className="group relative h-full"
      data-aos="zoom-in"
      data-aos-delay={100 + index * 100}
    >
      <div className="relative h-full p-6 rounded-xl bg-white dark:bg-gray-900 
        border border-gray-200 dark:border-gray-700 shadow-lg 
        hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
      >
        {/* Header */}
        <div className="flex justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {project.title}
            </h3>

            {project.date && (
              <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
                <Calendar size={14} />
                {project.date}
              </div>
            )}
          </div>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-blue-500 transition"
            >
              <Github size={20} />
            </a>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          {project.description}
        </p>

        {/* Highlights */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-blue-600" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Key Achievements
            </span>
          </div>

          {project.highlights.map((item, i) => (
            <p key={i} className="text-sm text-gray-600 dark:text-gray-300">
              • {item}
            </p>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs rounded-lg bg-gray-200 dark:bg-gray-800"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold 
              rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold 
              rounded-lg border"
            >
              <Github size={16} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
