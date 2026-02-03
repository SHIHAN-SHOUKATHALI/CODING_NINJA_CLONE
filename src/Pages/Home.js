import React, { useState } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Footer from './Footer';
import CourseSection from './CoursesGrid';
import SuccessStories from './StoriesCarousel';
import Advantage from './Advantages';
import Stats from './Stats';
import Recruiters from './Recruiters';
import ApplicationForm from './ApplicationForm';

export default function Home() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    const openForm = (courseName = null) => {
        setSelectedCourse(courseName);
        setIsFormOpen(true);
    };

    const closeForm = () => {
        setIsFormOpen(false);
        setSelectedCourse(null);
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar onOpenForm={() => openForm()} />
            <main className="flex-grow">
                <Hero onOpenForm={() => openForm()} />
                <CourseSection onApply={openForm} />
                <Stats />
                <SuccessStories />
                <Advantage />
                <Recruiters />
            </main>
            <Footer />
            <ApplicationForm
                isOpen={isFormOpen}
                onClose={closeForm}
                courseTitle={selectedCourse}
            />
        </div >
    );
}
