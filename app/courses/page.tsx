'use client';

import { motion } from 'framer-motion';
import { BookOpen, Clock, PlayCircle, Search, Star, Filter } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

type Course = {
  _id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  videoCount: number;
  duration: string;
  category: string;
};

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // We can seed this from the API or provide fallback data
  const fallbackCourses: Course[] = [
    {
      _id: '1',
      title: 'HTML 5 Mastery',
      slug: 'html-5-mastery',
      description: 'Learn HTML5 from scratch. Build semantic and accessible web pages.',
      thumbnail: 'https://images.unsplash.com/photo-1618335824240-6644eb9b8eeb?w=800&q=80',
      difficulty: 'beginner',
      videoCount: 15,
      duration: '4h 30m',
      category: 'HTML',
    },
    {
      _id: '2',
      title: 'Advanced CSS & Tailwind',
      slug: 'advanced-css-tailwind',
      description: 'Master modern CSS, Flexbox, Grid, and TailwindCSS for stunning UIs.',
      thumbnail: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80',
      difficulty: 'intermediate',
      videoCount: 24,
      duration: '8h 15m',
      category: 'CSS',
    },
    {
      _id: '3',
      title: 'JavaScript Essentials',
      slug: 'javascript-essentials',
      description: 'The complete guide to modern JavaScript (ES6+), DOM manipulation and async logic.',
      thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80',
      difficulty: 'beginner',
      videoCount: 40,
      duration: '12h 0m',
      category: 'JavaScript',
    },
    {
      _id: '4',
      title: 'React 18 & Next.js',
      slug: 'react-18-nextjs',
      description: 'Build production-ready full-stack applications with React and Next.js App Router.',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
      difficulty: 'advanced',
      videoCount: 55,
      duration: '18h 45m',
      category: 'React',
    }
  ];

  useEffect(() => {
    // Attempt to fetch courses from the API
    const fetchCourses = async () => {
      try {
        const res = await fetch('/api/courses');
        const data = await res.json();
        if (data.success && data.data.length > 0) {
          setCourses(data.data);
        } else {
          setCourses(fallbackCourses); // fallback if DB is empty
        }
      } catch (err) {
        console.error('Failed to fetch courses:', err);
        setCourses(fallbackCourses);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const categories = ['All', 'HTML', 'CSS', 'JavaScript', 'React', 'Python', 'DSA'];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      
      {/* Header Section */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800 pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
              Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Courses</span>
            </h1>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
              Level up your programming skills with our structured, interactive, and comprehensive courses.
            </p>
          </div>
          
          {/* Search and Filter Bar */}
          <div className="mt-10 max-w-4xl mx-auto flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search for courses, topics, or languages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-11 pr-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              />
            </div>
            
            <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 hide-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap px-6 py-3 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === cat 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Course Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">No courses found</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Try adjusting your search or category filters.</p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredCourses.map((course, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                key={course._id}
                className="group flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
              >
                {/* Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                  <img 
                    src={course.thumbnail || `https://source.unsplash.com/800x600/?programming,${course.category}`} 
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border bg-white/90 backdrop-blur-sm ${getDifficultyColor(course.difficulty)}`}>
                      {course.difficulty.charAt(0).toUpperCase() + course.difficulty.slice(1)}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-500 dark:text-gray-400 font-medium">
                    <span className="text-blue-600 dark:text-blue-400">{course.category}</span>
                  </div>
                  
                  <Link href={`/courses/${course.slug}`} className="block mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                  </Link>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3 flex-grow">
                    {course.description}
                  </p>
                  
                  {/* Meta stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-4">
                    <div className="flex items-center gap-1">
                      <PlayCircle size={16} />
                      <span>{course.videoCount} modules</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
