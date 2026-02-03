import React from 'react';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaBuilding, FaMoneyBillWave } from 'react-icons/fa6';
import { BsCalendarCheck } from 'react-icons/bs';

const stats = [
    {
        value: "10 Years of",
        label: "transforming tech careers",
        icon: <BsCalendarCheck />
    },
    {
        value: "1.5 Lac+",
        label: "Learners",
        icon: <FaUserGraduate />
    },
    {
        value: "1500+",
        label: "Alumni in MAANG",
        icon: <FaBuilding />
    },
    {
        value: "1 Cr+",
        label: "Highest CTC after completing the course",
        icon: <FaMoneyBillWave />
    }
];

export default function Stats() {
    return (
        <div className="bg-ninja-blue text-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className="min-h-[60vh] flex flex-col items-center justify-center text-center py-20 border-b border-gray-800 last:border-0"
                            initial={{ opacity: 0, y: 50, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-20%" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <motion.div
                                className="text-6xl md:text-8xl text-ninja-orange mb-8"
                                initial={{ scale: 0, rotate: -45 }}
                                whileInView={{ scale: 1, rotate: 0 }}
                                transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
                            >
                                {stat.icon}
                            </motion.div>
                            <h3 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4">
                                {stat.value}
                            </h3>
                            <p className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-300">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
