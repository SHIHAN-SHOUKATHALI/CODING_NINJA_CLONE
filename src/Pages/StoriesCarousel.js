import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaArrowRight } from 'react-icons/fa6';
import { BsArrowRight } from 'react-icons/bs';

const filters = [
    "Non tech to tech",
    "Service to product",
    "Tier 2/3 colleges",
    "Job Bootcamp",
    "Upskilling Courses"
];

const stories = [
    {
        name: 'Twisam',
        role: 'Full Stack Developer',
        quote: 'From optometrist to IT pro, thanks to Coding Ninjas. Their lessons help me excel in projects. CN transformed my journey, giving me clarity and optimization skills!',
        image: 'https://files.codingninjas.in/twisam-1-27989.webp',
        category: "Non tech to tech"
    },
    {
        name: 'Onkar Lapate',
        role: 'SDE-1',
        quote: 'Chose Coding Ninjas for structured, high-quality learning due to lack of support & structure. Top-notch mentors, quick TAs, and a supportive community. Best decision of my life.',
        image: 'https://files.codingninjas.in/onkar-27991.webp',
        category: "Service to product"
    },
    {
        name: 'Durgesh Chaubey',
        role: 'SDE - 1',
        quote: 'Coding Ninjas exceeded my college experience. After the course, I transitioned from a consultant to an SDE-1. Exceptional faculty, including alumni from top companies.',
        image: 'https://files.codingninjas.in/durgesh-27990.webp',
        category: "Tier 2/3 colleges"
    }
];

export default function StoriesCarousel() {
    const [activeFilter, setActiveFilter] = useState("Non tech to tech");

    return (
        <div className="py-24 bg-ninja-blue text-white relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-ninja-orange rounded-full mix-blend-screen filter blur-[100px] opacity-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="flex items-start mb-6 md:mb-0">
                        <div className="bg-white text-ninja-blue p-3 rounded-lg mr-4 mt-1">
                            <FaQuoteLeft className="text-2xl" />
                        </div>
                        <h2 className="text-3xl font-extrabold md:text-4xl leading-tight">
                            Stories from <br className="hidden md:block" /> people like you
                        </h2>
                    </div>

                    <a href="#" className="flex items-center text-ninja-orange font-bold hover:text-white transition-colors group">
                        Read all success stories
                        <BsArrowRight className="ml-2 text-xl group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-16 overflow-x-auto pb-4 scrollbar-hide">
                    {filters.map((filter, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap
                                ${activeFilter === filter
                                    ? 'bg-white text-ninja-blue'
                                    : 'bg-white/10 text-gray-400 hover:bg-white/20'}`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16">
                    {stories.map((story, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-[#1a1a1a] p-8 rounded-2xl border border-gray-800 relative hover:border-gray-600 transition-colors group"
                        >
                            {/* Floating Line Art Decoration */}
                            <div className="absolute top-4 left-4 border-l-2 border-t-2 border-gray-700 w-8 h-8 rounded-tl-lg opacity-50 group-hover:border-ninja-orange transition-colors"></div>

                            {/* Avatar */}
                            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                                <div className="w-20 h-20 rounded-full border-4 border-[#1a1a1a] overflow-hidden bg-gray-700">
                                    {/* Ideally use real images, here simple gradient or letters if placeholder */}
                                    <img
                                        src={story.image}
                                        alt={story.name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = `https://ui-avatars.com/api/?name=${story.name}&background=random`
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="mt-8 text-center">
                                <h3 className="text-xl font-bold text-white mb-1">{story.name}</h3>
                                <p className="text-gray-500 text-sm mb-6">{story.role}</p>

                                <p className="text-gray-300 text-sm leading-relaxed text-left">
                                    {story.quote}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
