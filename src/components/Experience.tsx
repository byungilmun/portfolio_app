"use client";

import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="min-h-screen flex items-center py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900"
    >
      <div className="max-w-4xl mx-auto w-full">
        <div className="space-y-10 sm:space-y-12">
          {/* Section Title */}
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white">
              Experience
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-zinc-900 dark:bg-white"></div>
          </div>

          {/* Timeline */}
          <div className="space-y-8 sm:space-y-10">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="relative pl-6 sm:pl-8 pb-8 sm:pb-10 border-l-2 border-zinc-200 dark:border-zinc-700 last:border-l-0 last:pb-0"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-zinc-900 dark:bg-white ring-4 ring-white dark:ring-zinc-900"></div>

                {/* Content */}
                <div className="space-y-4 sm:space-y-5">
                  {/* Header */}
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                        {exp.company}
                      </h3>
                      <span className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-medium">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-base sm:text-lg font-medium text-zinc-800 dark:text-zinc-200">
                      {exp.role}
                    </p>
                    <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  {/* Achievements */}
                  <div className="space-y-2.5 sm:space-y-3">
                    {exp.achievements.map((achievement, achIndex) => (
                      <div
                        key={achIndex}
                        className="flex items-start gap-3 text-sm sm:text-base text-zinc-800 dark:text-zinc-200 leading-relaxed"
                      >
                        <span className="text-zinc-500 dark:text-zinc-500 mt-1.5 sm:mt-1 flex-shrink-0">
                          •
                        </span>
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
