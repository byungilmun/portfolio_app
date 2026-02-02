"use client";

import { portfolioData } from "@/data/portfolio";

export default function Skills() {
  const { skills } = portfolioData;
  const categories = Object.keys(skills) as Array<keyof typeof skills>;

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 dark:bg-black"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="space-y-10 sm:space-y-12">
          {/* Section Title */}
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white">
              Skills
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-zinc-900 dark:bg-white"></div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
            {categories.map((category) => (
              <div
                key={category}
                className="space-y-4 p-6 sm:p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
              >
                {/* Category Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-4 sm:mb-6">
                  {category}
                </h3>

                {/* Skills List */}
                <div className="space-y-3 sm:space-y-3.5">
                  {skills[category].map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 group min-h-[32px]"
                    >
                      <div className="w-1.5 h-1.5 bg-zinc-500 dark:bg-zinc-500 rounded-full group-hover:bg-zinc-900 dark:group-hover:bg-white transition-colors flex-shrink-0"></div>
                      <span className="text-base sm:text-base text-zinc-800 dark:text-zinc-200 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
