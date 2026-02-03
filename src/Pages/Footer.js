import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-ninja-blue text-white pt-16 pb-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <h3 className="font-bold text-lg mb-4">Coding Ninjas</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">Products</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Courses</a></li>
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Try courses for free</a></li>
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Career Camp</a></li>
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Mock Interviews</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">Community</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">CodeStudio</a></li>
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Events</a></li>
                            <li><a href="#" className="hover:text-ninja-orange transition-colors">Campus Ninjas</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">Contact Us</h3>
                        <p className="text-gray-400 text-sm mb-4">
                            1800-123-3598<br />
                            contact@codingninjas.com
                        </p>
                        <div className="flex space-x-4">
                            {/* Social Icons Placeholder */}
                            <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-ninja-orange transition-colors cursor-pointer"></div>
                            <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-ninja-orange transition-colors cursor-pointer"></div>
                            <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-ninja-orange transition-colors cursor-pointer"></div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; 2024 Sunrise Mentors Pvt. Ltd.</p>
                    <div className="mt-4 md:mt-0">
                        <img src="https://files.codingninjas.in/images/google-play.png" alt="Play Store" className="h-10 inline-block mr-4 cursor-pointer" />
                        <img src="https://files.codingninjas.in/images/app-store.png" alt="App Store" className="h-10 inline-block cursor-pointer" />
                    </div>
                </div>
            </div>
        </footer>
    )
}
