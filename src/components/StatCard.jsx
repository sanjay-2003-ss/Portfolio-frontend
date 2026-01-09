import React from "react";

const StatCard = ({ stat }) => {
  return (
    <div
      data-aos="fade-up"
      className="
        flex flex-col items-center justify-center
        px-7 py-6 rounded-2xl select-none
        bg-white dark:bg-gray-900
        border dark:border-gray-700
        shadow-sm hover:shadow-2xl hover:scale-[1.06]
        transition-all duration-300 cursor-pointer
      "
    >
      {/* Number */}
      <h3 className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 drop-shadow">
        {stat.value}
      </h3>

      {/* Label */}
      <p className="mt-2 text-gray-700 dark:text-gray-300 font-medium tracking-wide">
        {stat.label}
      </p>
    </div>
  );
};

export default StatCard;
