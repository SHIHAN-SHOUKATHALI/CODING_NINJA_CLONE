import React from 'react';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher, FaHandsHelping, FaBriefcase } from 'react-icons/fa';

const advantages = [
    {
        title: "Top Faculty",
        description: "Learn from alumni of IITs, Stanfords, and FAANG companies. Get industry-relevant practical knowledge.",
        icon: <FaChalkboardTeacher />,
        color: "text-orange-500"
    },
    {
        title: "1:1 Doubt Support",
        description: "Get your doubts resolved instantly by our expert teaching assistants via chat/video call.",
        icon: <FaHandsHelping />,
        color: "text-blue-500"
    },
    {
        title: "Placement Assistance",
        description: "Dedicated placement cell to help you land your dream job at top product companies.",
        icon: <FaBriefcase />,
        color: "text-green-500"
    }
];

export default function Advantages() {
    return (
        <div className="bg-ninja-blue text-white overflow-hidden relative pb-32">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-ninja-orange rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-24 pt-20">
                    <h2 className="text-ninja-orange font-bold tracking-wide uppercase mb-4 text-xl">Why Us?</h2>
                    <h2 className="text-4xl font-extrabold sm:text-6xl">
                        Your one stop destination to <br />
                        <span className="text-white">code, create & connect</span>
                    </h2>
                </div>

                <div className="flex flex-col">
                    {advantages.map((adv, index) => (
                        <motion.div
                            key={index}
                            className="min-h-[50vh] flex flex-col items-center justify-center text-center py-20 border-b border-gray-800 last:border-0"
                            initial={{ opacity: 0, scale: 0.9, y: 100 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: false, margin: "-15%" }}
                            transition={{ duration: 0.7, type: "spring", bounce: 0.4 }}
                        >
                            <motion.div
                                className={`text-7xl md:text-9xl mb-8 ${adv.color}`}
                                initial={{ scale: 0, rotate: 180 }}
                                whileInView={{ scale: 1, rotate: 0 }}
                                transition={{ duration: 0.6, delay: 0.1, type: "spring" }}
                            >
                                {adv.icon}
                            </motion.div>
                            <h3 className="text-5xl md:text-6xl font-bold mb-6">
                                {adv.title}
                            </h3>
                            <p className="text-xl md:text-3xl text-gray-400 max-w-3xl leading-relaxed">
                                {adv.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
