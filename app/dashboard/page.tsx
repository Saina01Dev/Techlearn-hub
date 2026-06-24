'use client';

import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Clock, PlayCircle, Settings, Award, Flame, Code } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function StudentDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Simple client-side auth check
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/login');
      return;
    }
    
    setUser(JSON.parse(userData));
  }, [router]);

  if (!user) return null; // Or a loading spinner

  const stats = [
    { title: 'Courses Enrolled', value: '4', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { title: 'Modules Completed', value: '28', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
    { title: 'Total Study Time', value: '32h', icon: Clock, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
    { title: 'Certificates', value: '1', icon: Award, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 flex flex-col items-center">
            <div className="w-24 h-24 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-3xl text-white font-bold mb-4 shadow-md">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white text-center">{user.name}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{user.email}</p>
            
            <nav className="w-full space-y-2">
              <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-medium rounded-lg transition-colors">
                <BookOpen size={18} />
                My Learning
              </Link>
              <Link href="/dashboard/profile" className="flex items-center gap-3 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-medium rounded-lg transition-colors">
                <Settings size={18} />
                Settings
              </Link>
              {user.role === 'admin' && (
                <Link href="/admin" className="flex items-center gap-3 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-medium rounded-lg transition-colors mt-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                  <Settings size={18} />
                  Admin Panel
                </Link>
              )}
            </nav>
            
            <button 
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                router.push('/');
              }}
              className="w-full mt-8 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30 rounded-lg transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-8">
          
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div className="relative z-10">
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name.split(' ')[0]}! 👋</h1>
              <p className="text-blue-100 max-w-xl">You've learned for 4 hours this week. Keep up the great work and stay consistent to reach your goals.</p>
            </div>
            
            {/* Streak Widget */}
            <div className="relative z-10 mt-6 sm:mt-0 flex items-center gap-3 bg-white/20 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20">
              <div className="w-12 h-12 bg-gradient-to-t from-orange-500 to-yellow-400 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/50">
                <Flame size={24} className="text-white" fill="currentColor" />
              </div>
              <div>
                <p className="text-sm font-medium text-blue-100 uppercase tracking-wider">Current Streak</p>
                <p className="text-2xl font-bold">5 Days</p>
              </div>
            </div>

            <div className="absolute right-0 bottom-0 opacity-20 pointer-events-none transform translate-x-1/4 translate-y-1/4">
              <BookOpen size={200} />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={stat.title} 
                  className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col"
                >
                  <div className={`w-10 h-10 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{stat.title}</h3>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                </motion.div>
              )
            })}
          </div>

          {/* Continue Learning */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Continue Learning</h2>
              <Link href="/courses" className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400">View all</Link>
            </div>
            <div className="p-6">
              {/* Sample active course */}
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700 flex-shrink-0 relative group">
                  <img src="https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80" alt="JavaScript" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">JAVASCRIPT</span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">JavaScript Essentials</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-1">Next up: 4. Variables & Data Types</p>
                  
                  {/* Progress bar */}
                  <div className="mt-auto">
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-gray-700 dark:text-gray-300">Progress</span>
                      <span className="text-blue-600 dark:text-blue-400">45%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center sm:pl-4">
                  <Link href="/courses/javascript-essentials" className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-colors">
                    <PlayCircle size={18} /> Resume
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Challenge */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-yellow-400"></div>
            <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-yellow-100 dark:bg-yellow-900/30 rounded-2xl flex items-center justify-center flex-shrink-0 text-yellow-600 dark:text-yellow-400">
                  <Code size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Daily Coding Challenge</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Write a function to reverse a string in Python without using built-in methods.</p>
                </div>
              </div>
              <button className="whitespace-nowrap px-6 py-3 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-medium rounded-xl hover:border-yellow-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-all focus:outline-none focus:ring-4 focus:ring-yellow-400/20">
                Solve Challenge
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}