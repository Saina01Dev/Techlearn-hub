'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, CheckCircle, ChevronLeft, ChevronRight, RotateCcw, Target, BrainCircuit, Play } from 'lucide-react';
import Link from 'next/link';

// Mock Flashcard Data
const flashcards = [
  {
    id: 1,
    topic: 'React',
    question: 'What is the Virtual DOM and how does it work?',
    answer: 'The Virtual DOM is a lightweight JavaScript representation of the actual DOM. When state changes, React creates a new Virtual DOM, compares it with the previous one (Diffing), and calculates the most efficient way to update the real DOM (Reconciliation). This minimizes expensive layout thrashing in the browser.'
  },
  {
    id: 2,
    topic: 'JavaScript',
    question: 'Explain Closures in JavaScript.',
    answer: 'A closure is a feature where an inner function has access to the outer (enclosing) function’s variables, even after the outer function has returned. This happens because variables in JavaScript are lexically scoped. Closures are often used for data privacy and function currying.'
  },
  {
    id: 3,
    topic: 'DSA',
    question: 'What is the time complexity of searching in a Hash Table?',
    answer: 'In the average case, searching in a Hash Table is O(1) constant time, because the hash function computes the exact index of the item. However, in the worst-case scenario (where all keys hash to the same index and form a linked list, causing a collision), the time complexity degrades to O(n).'
  }
];

export default function InterviewPrepPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = flashcards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === flashcards.length - 1 ? 0 : prev + 1));
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? flashcards.length - 1 : prev - 1));
    }, 150);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-20">
      
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800 pt-10 pb-12 mb-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-100 dark:border-blue-800/50 mb-4">
              <BrainCircuit size={16} />
              <span>Premium Feature</span>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
              Nail Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Interviews</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Practice the most frequently asked questions in FAANG and top tech companies using our smart flashcards.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-center bg-gray-50 dark:bg-gray-900 px-6 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <span className="text-gray-500 text-sm font-medium">Questions Mastered</span>
              <span className="text-3xl font-bold text-gray-900 dark:text-white mt-1 flex items-center gap-2">
                <CheckCircle size={24} className="text-green-500" /> 142
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Flashcard Area */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        <div className="w-full max-w-2xl">
          {/* Progress Indicator */}
          <div className="flex justify-between items-center mb-6 text-sm font-medium text-gray-500 dark:text-gray-400">
            <span>Card {currentIndex + 1} of {flashcards.length}</span>
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2.5 py-1 rounded-md">
              {currentCard.topic}
            </span>
          </div>

          {/* Flashcard Component */}
          <div className="relative w-full h-[350px] perspective-1000 mb-10">
            <motion.div
              className="w-full h-full relative preserve-3d cursor-pointer"
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
              onClick={() => setIsFlipped(!isFlipped)}
              style={{ transformStyle: 'preserve-3d' }}
            >
              
              {/* Front (Question) */}
              <div 
                className="absolute inset-0 w-full h-full backface-hidden bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 p-8 md:p-12 flex flex-col items-center justify-center text-center"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <Target size={40} className="text-blue-500 mb-6 opacity-80" />
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                  {currentCard.question}
                </h3>
                <p className="text-gray-400 text-sm mt-10 flex items-center gap-2 absolute bottom-6">
                  <RotateCcw size={14} /> Click to flip
                </p>
              </div>

              {/* Back (Answer) */}
              <div 
                className="absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl shadow-xl p-8 md:p-12 flex flex-col justify-center text-center text-white"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="w-full max-h-full overflow-y-auto hide-scrollbar">
                  <h3 className="text-xl md:text-2xl font-medium leading-relaxed">
                    {currentCard.answer}
                  </h3>
                </div>
                <p className="text-blue-200 text-sm mt-auto pt-6 flex items-center justify-center gap-2">
                  <RotateCcw size={14} /> Click to flip back
                </p>
              </div>

            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6">
            <button 
              onClick={handlePrev}
              className="p-4 rounded-full bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 transition-all active:scale-95"
            >
              <ChevronLeft size={24} />
            </button>
            
            <button 
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center gap-2"
            >
              <RotateCcw size={20} />
              {isFlipped ? 'Show Question' : 'Show Answer'}
            </button>

            <button 
              onClick={handleNext}
              className="p-4 rounded-full bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 transition-all active:scale-95"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
}
