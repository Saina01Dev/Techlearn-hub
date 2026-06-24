'use client';

import { useState } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle, Bookmark, Copy, MessageSquare, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function CourseDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [activeTab, setActiveTab] = useState('theory');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Mock data for the specific course topics
  const topics = [
    { id: '1', title: 'Introduction', isCompleted: true },
    { id: '2', title: 'Syntax & Basics', isCompleted: true },
    { id: '3', title: 'Variables & Data Types', isCompleted: false },
    { id: '4', title: 'Functions', isCompleted: false },
    { id: '5', title: 'Control Flow', isCompleted: false },
    { id: '6', title: 'Arrays & Objects', isCompleted: false },
    { id: '7', title: 'Asynchronous Programming', isCompleted: false },
  ];

  return (
    <div className="flex h-[calc(100vh-80px)] bg-white dark:bg-gray-900 mt-20">
      
      {/* Left Sidebar - Navigation (W3Schools style) */}
      <div className={`
        ${isSidebarOpen ? 'w-64' : 'w-0'} 
        flex-shrink-0 border-r border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 overflow-y-auto transition-all duration-300
      `}>
        <div className="p-4">
          <h2 className="text-sm font-bold tracking-wider text-gray-500 uppercase mb-4">Course Topics</h2>
          <nav className="space-y-1">
            {topics.map((topic, idx) => (
              <button
                key={topic.id}
                className={`
                  w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg
                  ${idx === 2 
                    ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400' 
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
                  }
                `}
              >
                <span className="truncate">{topic.title}</span>
                {topic.isCompleted && <CheckCircle size={14} className="text-green-500 ml-2" />}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top toolbar inside content */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm z-10">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
            <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
              <button 
                onClick={() => setActiveTab('theory')}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'theory' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                Theory
              </button>
              <button 
                onClick={() => setActiveTab('video')}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors flex items-center gap-2 ${activeTab === 'video' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                <PlayCircle size={16} />
                Video Tutorial
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
              <Bookmark size={18} />
              <span className="hidden sm:inline">Save</span>
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-lg text-sm font-medium hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors">
              <CheckCircle size={18} />
              Mark Completed
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
          <div className="max-w-4xl mx-auto flex flex-col gap-8">
            
            {activeTab === 'theory' ? (
              <>
                <div className="prose prose-blue dark:prose-invert max-w-none">
                  <h1 className="text-3xl font-extrabold mb-4">Variables & Data Types</h1>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                    Variables are containers for storing data values. In modern programming, you should use specific keywords to declare these containers depending on how you plan to use them.
                  </p>

                  <h2 className="text-2xl font-bold mt-8 mb-4">The let and const Keywords</h2>
                  <p className="mb-4">
                    Before ES6 (2015), JavaScript only had the <code>var</code> keyword. Today, it is recommended to use <code>let</code> and <code>const</code> instead.
                  </p>
                  
                  {/* Code block with premium styling */}
                  <div className="my-6 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm bg-gray-900 text-gray-100 font-mono text-sm">
                    <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
                      <span className="text-xs text-gray-400">javascript</span>
                      <button className="text-gray-400 hover:text-white transition-colors" title="Copy code">
                        <Copy size={14} />
                      </button>
                    </div>
                    <div className="p-4 overflow-x-auto">
                      <pre>
                        <code>
<span className="text-purple-400">let</span> age = <span className="text-yellow-300">25</span>;<br/>
<span className="text-gray-500">// age can be reassigned</span><br/>
age = <span className="text-yellow-300">26</span>;<br/>
<br/>
<span className="text-purple-400">const</span> name = <span className="text-green-400">"John"</span>;<br/>
<span className="text-gray-500">// name cannot be reassigned (will throw an error)</span><br/>
<span className="text-gray-500">// name = "Doe"; </span>
                        </code>
                      </pre>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg my-6">
                    <p className="text-sm text-blue-800 dark:text-blue-300 font-medium m-0">
                      <strong>Tip:</strong> Always use <code>const</code> unless you know the value will change. This makes your code more predictable and prevents bugs.
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-8 mt-8 border-t border-gray-200 dark:border-gray-800">
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600">
                    <ChevronLeft size={16} /> Previous: Syntax
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                    Next: Functions <ChevronRight size={16} />
                  </button>
                </div>
              </>
            ) : (
              <div className="w-full flex flex-col items-center">
                <h1 className="text-2xl font-bold w-full mb-6 text-left">Video Lesson: Variables & Data Types</h1>
                <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl aspect-video bg-gray-900 flex items-center justify-center">
                  {/* YouTube Embed Placeholder */}
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=1200&q=80')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                  <button className="z-10 bg-white/20 hover:bg-white/30 backdrop-blur-md p-4 rounded-full transition-transform hover:scale-110">
                    <PlayCircle size={64} className="text-white drop-shadow-lg" />
                  </button>
                </div>
                <div className="w-full mt-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                  <h3 className="font-bold text-lg mb-2">Video Notes</h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
                    <li>0:00 - Introduction to Variables</li>
                    <li>2:30 - Difference between var, let, and const</li>
                    <li>8:15 - Primitive Data Types</li>
                    <li>14:20 - Reference Data Types</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Comments Section */}
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <MessageSquare size={20} /> Discussion (3)
              </h3>
              <div className="flex gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                  Y
                </div>
                <div className="flex-1">
                  <textarea 
                    className="w-full border border-gray-300 dark:border-gray-700 rounded-xl p-3 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                    rows={3}
                    placeholder="Ask a question or share a thought..."
                  ></textarea>
                  <div className="flex justify-end mt-2">
                    <button className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-100">
                      Post Comment
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Right Sidebar - Recommended Videos / Resources */}
      <div className="hidden xl:block w-80 border-l border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 overflow-y-auto p-4">
        <h2 className="text-sm font-bold tracking-wider text-gray-500 uppercase mb-4 mt-2">Recommended Videos</h2>
        
        <div className="space-y-4">
          {[1, 2, 3].map((v) => (
            <div key={v} className="group cursor-pointer">
              <div className="relative h-32 rounded-lg overflow-hidden mb-2 bg-gray-200 dark:bg-gray-800">
                <img 
                  src={`https://source.unsplash.com/800x600/?coding,technology&sig=${v}`} 
                  alt="Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1.5 rounded">
                  10:45
                </div>
              </div>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Advanced Variable Concepts in Programming
              </h4>
              <p className="text-xs text-gray-500 mt-1">TechMaster Channel</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
