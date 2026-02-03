import React from 'react';

const studentCourses = [
    { category: 'Web Development', title: 'Full Stack Web Development (MERN)', image: 'https://files.codingninjas.in/web-dev-17284.webp', gradient: 'from-purple-400 to-indigo-500' },
    { category: 'DSA', title: 'Data Structures & Algorithms (C++)', image: 'https://files.codingninjas.in/dsa-17286.webp', gradient: 'from-green-400 to-teal-500' },
    { category: 'DSA', title: 'Data Structures & Algorithms (Python)', image: 'https://files.codingninjas.in/dsa-17286.webp', gradient: 'from-green-400 to-teal-500' },
    { category: 'Competitive Programming', title: 'Competitive Programming', image: 'https://files.codingninjas.in/cp-17286.webp', gradient: 'from-yellow-400 to-orange-500' },
];

const professionalCourses = [
    { category: 'Data Analytics', title: 'Data Analytics Job Bootcamp', image: 'https://files.codingninjas.in/da-17283.webp', gradient: 'from-orange-400 to-red-500' },
    { category: 'Web Development', title: 'Full Stack Web Dev Job Bootcamp', image: 'https://files.codingninjas.in/web-dev-17284.webp', gradient: 'from-purple-400 to-indigo-500' },
    { category: 'Data Science', title: 'Data Science & Machine Learning', image: 'https://files.codingninjas.in/ds-17285.webp', gradient: 'from-blue-400 to-cyan-500' },
    { category: 'GenAI', title: 'GenAI & LLMs for Professionals', image: 'https://files.codingninjas.in/genai-17285.webp', gradient: 'from-pink-400 to-rose-500' },
];

const CourseCard = ({ course, onApply }) => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col h-full">
        <div className={`h-40 bg-gradient-to-r ${course.gradient} relative`}>
            <div className="absolute inset-0 flex items-center justify-center text-white text-opacity-50 font-bold text-xl px-4 text-center">
                {course.category}
            </div>
        </div>
        <div className="p-6 flex flex-col flex-grow">
            <div className="text-xs font-semibold text-ninja-orange uppercase tracking-wide">
                {course.category}
            </div>
            <h3 className="mt-2 text-lg font-bold text-gray-900 leading-tight mb-4 flex-grow">
                {course.title}
            </h3>
            <div className="flex items-center justify-between mt-auto">
                <span className="text-sm text-gray-500">4.8 (2K+ reviews)</span>
                <button
                    onClick={() => onApply(course.title)}
                    className="text-ninja-orange font-semibold text-sm hover:underline focus:outline-none">
                    Apply Now &rarr;
                </button>
            </div>
        </div>
    </div>
);

export default function CoursesGrid({ onApply }) {
    return (
        <div className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Our <span className="text-ninja-orange">Courses</span>
                    </h2>
                    <p className="mt-4 text-xl text-gray-500">
                        Structured learning for every stage of your career.
                    </p>
                </div>

                {/* For College Students Section */}
                <div className="mb-20">
                    <div className="flex items-center mb-8">
                        <div className="bg-orange-100 p-3 rounded-lg mr-4">
                            <span className="text-2xl">🎓</span>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900">For College Students</h3>
                            <p className="text-gray-500">Master coding foundations and ace placements.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {studentCourses.map((course, index) => (
                            <CourseCard key={index} course={course} onApply={onApply} />
                        ))}
                    </div>
                </div>

                {/* For Working Professionals Section */}
                <div>
                    <div className="flex items-center mb-8">
                        <div className="bg-blue-100 p-3 rounded-lg mr-4">
                            <span className="text-2xl">💼</span>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900">For Working Professionals</h3>
                            <p className="text-gray-500">Upskill and switch to top product companies.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {professionalCourses.map((course, index) => (
                            <CourseCard key={index} course={course} onApply={onApply} />
                        ))}
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <button className="px-8 py-3 bg-white border border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition-colors">
                        View All Courses
                    </button>
                </div>
            </div>
        </div>
    )
}
