import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ onOpenForm }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center cursor-pointer">
              {/* Logo Placeholder */}
              <span className="text-2xl font-bold text-ninja-blue tracking-tighter">
                Coding<span className="text-ninja-orange">Ninjas</span>
              </span>
            </div>
            <div className="hidden md:ml-8 md:flex md:space-x-8">
              <div className="relative group">
                <button className="flex items-center text-gray-700 hover:text-ninja-orange px-3 py-2 text-sm font-medium transition-colors focus:outline-none">
                  Courses
                  <svg className="ml-1 h-4 w-4 group-hover:transform group-hover:rotate-180 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                <div className="absolute left-0 mt-0 w-[600px] bg-white rounded-xl shadow-2xl border border-gray-100 hidden group-hover:block transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 z-50">
                  <div className="flex p-6">
                    {/* For College Students */}
                    <div className="w-1/2 pr-6 border-r border-gray-100">
                      <h4 className="text-gray-900 font-bold mb-4 flex items-center">
                        <span className="bg-orange-100 p-1 rounded mr-2">🎓</span>
                        For College Students
                      </h4>
                      <ul className="space-y-3">
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Web Development (Full Stack)</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Data Structures & Algorithms (C++)</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Data Structures & Algorithms (Java)</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Data Structures & Algorithms (Python)</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Competitive Programming</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Interview Preparation</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Data Analytics</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Machine Learning</a></li>
                      </ul>
                    </div>

                    {/* For Working Professionals */}
                    <div className="w-1/2 pl-6">
                      <h4 className="text-gray-900 font-bold mb-4 flex items-center">
                        <span className="bg-blue-100 p-1 rounded mr-2">💼</span>
                        For Working Professionals
                      </h4>
                      <ul className="space-y-3">
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Data Analytics Job Bootcamp</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Full Stack Web Dev Job Bootcamp</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Data Science Job Bootcamp</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Generative AI & LLMs</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">System Design</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">React & Next.js Advanced</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-ninja-orange text-sm block">Backend Development (Node.js)</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-gray-50 px-6 py-3 rounded-b-xl border-t border-gray-100 flex justify-between items-center">
                    <span className="text-xs text-gray-500 font-medium">Explore all courses &rarr;</span>
                    <span className="text-xs text-ninja-orange font-bold">New: GenAI Certification</span>
                  </div>
                </div>
              </div>
              <a href="#" className="text-gray-700 hover:text-ninja-orange px-3 py-2 text-sm font-medium transition-colors">Scholarship</a>
              <a href="#" className="bg-orange-100 text-ninja-orange px-2 py-0.5 rounded text-xs ml-1 font-semibold">FREE</a>
              <a href="#" className="flex items-center text-gray-700 hover:text-ninja-orange px-3 py-2 text-sm font-medium transition-colors">
                Community
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a href="#" className="text-gray-700 hover:text-ninja-orange px-3 py-2 text-sm font-medium transition-colors">Practice</a>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="text-gray-700 hover:text-ninja-blue px-4 py-2 text-sm font-medium">
              Login
            </Link>
            <button
              onClick={onOpenForm}
              className="bg-ninja-orange hover:bg-orange-600 text-white px-5 py-2.5 rounded text-sm font-bold transition-colors shadow-md transform hover:scale-105 duration-200">
              Enrol Now
            </button>
          </div>
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-ninja-orange"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Courses</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Scholarship</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Community</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Practice</a>
            <div className="mt-4 flex flex-col space-y-2 px-3">
              <Link to="/login" className="w-full text-center border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium block">Login</Link>
              <button onClick={onOpenForm} className="w-full text-center bg-ninja-orange text-white px-4 py-2 rounded-md text-sm font-medium">Enrol Now</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
