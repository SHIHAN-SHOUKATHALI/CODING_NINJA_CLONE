
import React from 'react';

export default function Hero({ onOpenForm }) {
    return (
        <div className="relative bg-ninja-blue text-white overflow-hidden pb-16 lg:pb-0">
            <div className="absolute inset-0 z-0 opacity-10">
                <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 100 L100 0 L100 100 Z" fill="white" />
                </svg>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between py-12 lg:py-24">
                    <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
                        <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                            <span className="text-yellow-400 font-bold mr-2">New</span>
                            <span className="text-sm font-medium">Full Stack Web Dev Course with GenAI</span>
                        </div>

                        <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
                            Get the tech career<br />
                            you deserve. <span className="text-ninja-orange">Faster.</span>
                        </h1>

                        <p className="text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0">
                            Structured, practice-based learning with 1:1 expert doubt support.
                            Designed by IIT/Stanford alumni.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                            <button onClick={onOpenForm} className="w-full sm:w-auto px-8 py-4 bg-ninja-orange hover:bg-orange-600 text-white font-bold rounded-lg shadow-lg transform hover:-translate-y-1 transition-all duration-200">
                                Explore Courses
                            </button>
                            <button className="w-full sm:w-auto px-8 py-4 bg-white text-ninja-blue font-bold rounded-lg shadow-lg hover:bg-gray-100 transform hover:-translate-y-1 transition-all duration-200 flex items-center justify-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                Watch Success Story
                            </button>
                        </div>

                        <div className="pt-8 flex items-center justify-center lg:justify-start text-sm text-gray-400 space-x-6">
                            <div className="flex items-center">
                                <span className="font-bold text-white text-xl mr-1"></span>
                            </div>
                            <div className="flex items-center">
                                <span className="font-bold text-white text-xl mr-1"></span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center lg:justify-end">
                        <div className="relative">
                            {/* Abstract/Student Image Placeholder */}
                            <div className="bg-gradient-to-tr from-ninja-orange to-purple-500 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-30 absolute -top-10 -right-10 animate-pulse"></div>
                            <div className="relative bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-2xl max-w-sm">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="h-12 w-12 rounded-full bg-gray-600"></div>
                                    <div>
                                        <div className="h-4 w-32 bg-gray-600 rounded mb-2"></div>
                                        <div className="h-3 w-20 bg-gray-700 rounded"></div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="h-3 w-full bg-gray-700 rounded"></div>
                                    <div className="h-3 w-full bg-gray-700 rounded"></div>
                                    <div className="h-3 w-2/3 bg-gray-700 rounded"></div>
                                </div>
                                <div className="mt-6 p-4 bg-ninja-blue rounded-xl border border-gray-700">
                                    <p className="text-white text-sm font-semibold">"Coding Ninjas helped me bag a package of 24 LPA at Amazon!"</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
