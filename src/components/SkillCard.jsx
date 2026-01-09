import React from "react";
import { motion } from "framer-motion";

const SkillCard = ({ skill, Icon }) => {
  return (
    <motion.div
      data-aos="zoom-in"
      whileHover={{ scale: 1.08, rotateX: 3, rotateY: -3 }}
      transition={{ type: "spring", stiffness: 150, damping: 14 }}
      className="
        p-6 rounded-xl select-none cursor-pointer
        shadow-md border bg-white/60 backdrop-blur-xl
        dark:bg-white/10 dark:border-gray-700/40
        hover:shadow-2xl hover:bg-white/80 
        dark:hover:bg-white/15 transition-all duration-300
      "
    >

      {/* Icon Aura */}
      {Icon && (
        <div className="flex justify-center">
          <div
            className="
              p-4 rounded-full 
              bg-gradient-to-br from-blue-500/20 to-purple-500/20
              shadow-[0_0_25px_rgba(0,0,255,0.20)]
            "
          >
            <Icon size={42} className={`${skill.color || "text-blue-500"} drop-shadow-lg`} />
          </div>
        </div>
      )}

      {/* Category Title */}
      <h3 className="mt-5 text-xl font-bold text-center tracking-wide text-gray-800 dark:text-gray-100">
        {skill.category}
      </h3>

      {/* Skill Items */}
      <ul className="mt-4 space-y-2 text-gray-600 dark:text-gray-300 text-sm">
        {skill.items.map((item, i) => (
          <li key={item + i} className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></span>
            {item}
          </li>
        ))}
      </ul>

    </motion.div>
  );
};

export default SkillCard;
