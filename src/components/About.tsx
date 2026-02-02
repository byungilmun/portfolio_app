"use client";

import { portfolioData } from "@/data/portfolio";

export default function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900"
    >
      <div className="max-w-4xl mx-auto w-full">
        <div className="space-y-10 sm:space-y-12">
          {/* Section Title */}
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white">
              About Me
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-zinc-900 dark:bg-white"></div>
          </div>

          {/* Description */}
          <div className="space-y-6 sm:space-y-8">
            <p className="text-base sm:text-lg md:text-xl text-zinc-800 dark:text-zinc-200 leading-relaxed sm:leading-relaxed md:leading-relaxed whitespace-pre-line">
              {about.description}
            </p>

            {/* Quick Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-6">
              <div className="p-5 sm:p-6 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-100 dark:border-zinc-700">
                <div className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-2">
                  경력
                </div>
                <div className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                  {about.experience}
                </div>
              </div>
              <div className="p-5 sm:p-6 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-100 dark:border-zinc-700">
                <div className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-2">
                  전문 분야
                </div>
                <div className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                  {about.focus}
                </div>
              </div>
            </div>
          </div>

          {/* Strengths */}
          <div className="space-y-5 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
              강점
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {about.strengths.map((strength, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 sm:p-5 bg-zinc-50 dark:bg-zinc-800 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-600 min-h-[56px]"
                >
                  <div className="w-2 h-2 bg-zinc-900 dark:bg-white rounded-full flex-shrink-0"></div>
                  <span className="text-base sm:text-base text-zinc-800 dark:text-zinc-200">
                    {strength}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
