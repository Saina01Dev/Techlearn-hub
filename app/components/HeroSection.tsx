'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Code, PlayCircle, Star, Terminal } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-gray-900 pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 transform">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 opacity-50 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-100 dark:border-blue-800/50">
            <Star size={14} className="fill-current" />
            <span>The #1 platform for modern programming</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Master Code. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Build the Future.
            </span>
          </h1>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-300">
            Learn HTML, CSS, JavaScript, React, Python and more with curated theory, 
            interactive code playgrounds, and the best YouTube tutorials all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/courses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all hover:-translate-y-1"
            >
              Explore Courses
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-gray-900 dark:text-white bg-white dark:bg-gray-800 rounded-full border-2 border-gray-200 dark:border-gray-700 hover:border-blue-600 dark:hover:border-purple-600 transition-all hover:-translate-y-1"
            >
              Start for Free
            </Link>
          </div>
        </motion.div>

        {/* Feature Cards/Floating Elements */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {/* Card 1 */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 transform hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <Code className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Interactive Theory</h3>
            <p className="text-gray-600 dark:text-gray-400">Read structured, W3Schools-inspired documentation with real-world examples.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 transform hover:-translate-y-2 transition-transform duration-300 -translate-y-4 md:-translate-y-8">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <PlayCircle className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Curated Videos</h3>
            <p className="text-gray-600 dark:text-gray-400">Watch the best YouTube tutorials handpicked by experts for every topic.</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 transform hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <Terminal className="text-cyan-600 dark:text-cyan-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Code Playground</h3>
            <p className="text-gray-600 dark:text-gray-400">Practice what you learn instantly with our built-in code editor.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
