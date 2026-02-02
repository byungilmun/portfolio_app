"use client";

import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const { hero } = portfolioData;

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-900 dark:to-black"
    >
      <div className="max-w-4xl mx-auto text-center w-full">
        {/* Main Content */}
        <div className="space-y-6 sm:space-y-8 animate-fade-in px-2">
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-green-600 dark:text-green-500 tracking-tight leading-tight">
              {hero.name}
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-800 dark:text-zinc-200">
              {hero.title}
            </h2>
          </div>

          <p className="text-base sm:text-lg md:text-xl text-zinc-700 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
            {hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center pt-4 sm:pt-8 px-4 sm:px-0">
            <a
              href="#projects"
              className="min-h-[48px] px-8 py-3.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-medium hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center"
            >
              프로젝트 보기
            </a>
            <a
              href="#contact"
              className="min-h-[48px] px-8 py-3.5 border-2 border-zinc-900 dark:border-white text-zinc-900 dark:text-white rounded-full font-medium hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-zinc-900 transition-all active:scale-95 text-center flex items-center justify-center"
            >
              연락하기
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
          <a href="#about" className="block p-2">
            <svg
              className="w-6 h-6 text-zinc-500 dark:text-zinc-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
