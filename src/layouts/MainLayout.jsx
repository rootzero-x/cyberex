// src/layouts/MainLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/utils/ScrollToTop';

const MainLayout = () => {
    return (
        <div className="bg-white dark:bg-cyber-black min-h-screen text-gray-900 dark:text-white selection:bg-cyber-primary selection:text-black flex flex-col">
            <ScrollToTop />
            <Navbar />
            <main className="flex-grow pt-20">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
