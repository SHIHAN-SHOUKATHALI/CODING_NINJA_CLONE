import React from 'react';
import { motion } from 'framer-motion';

// Mock company data (since we don't have actual logo images, using styled text placeholders)
const companies = [
    { name: "Google", color: "#4285F4" },
    { name: "Microsoft", color: "#F25022" },
    { name: "Amazon", color: "#FF9900" },
    { name: "Adobe", color: "#FF0000" },
    { name: "Samsung", color: "#1428A0" },
    { name: "Uber", color: "#000000" },
    { name: "Facebook", color: "#1877F2" },
    { name: "Netflix", color: "#E50914" },
    { name: "Walmart", color: "#0071CE" },
    { name: "Flipkart", color: "#2874F0" },
    { name: "Oracle", color: "#C74634" }
];

// Duplicate the list to ensure seamless infinite scroll
const marqueeReview = [...companies, ...companies];

export default function Recruiters() {
    return (
        <div className="py-20 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
                <h2 className="text-3xl font-extrabold text-ninja-blue sm:text-4xl">
                    Our Top Recruiting Companies
                </h2>
                <div className="w-20 h-1 bg-ninja-orange mx-auto mt-4 rounded-full"></div>
            </div>

            <div className="relative w-full overflow-hidden">
                {/* Gradient Masks for fading edges */}
                <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
                <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>

                <motion.div
                    className="flex space-x-12 whitespace-nowrap"
                    animate={{ x: "-50%" }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30, // Adjust speed here
                            ease: "linear",
                        },
                    }}
                    style={{ width: "fit-content" }}
                >
                    {marqueeReview.map((company, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center h-24 w-48 bg-white rounded-xl shadow-sm border border-gray-100 flex-shrink-0 hover:shadow-md transition-shadow duration-300"
                        >
                            <span
                                className="text-2xl font-bold"
                                style={{ color: company.color }}
                            >
                                {company.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
