'use client';

import Footer from '@/components/sheard/Footer';
import Navbar from '@/components/sheard/Navbar';

import Preloader from '@/components/sheard/Preloader';
import React from 'react';
import WhatsAppButton from '@/components/sheard/WhatsAppButton';

const MainLayout = ({ children }) => {
    return (
        <>
            <Preloader />
            {/* Fixed overlay header — floats on top of Hero */}
            <div className="fixed top-0 left-0 right-0 z-50">
                <Navbar />
            </div>
            {/* Page content — no top padding needed, Hero handles it */}
            <div>
                {children}
                <Footer />
                <WhatsAppButton />
            </div>
        </>
    );
};

export default MainLayout;
