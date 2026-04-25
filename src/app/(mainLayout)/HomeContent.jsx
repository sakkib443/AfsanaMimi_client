"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchCategories } from "@/redux/categorySlice";
import Hero from "@/components/Home/Hero";
import WhatWeProvide from "@/components/Home/WhatWeProvide";
import MissionSection from "@/components/Home/MissionSection";
import TestimonialSection from "@/components/Home/TestimonialSection";
import CompanyLogos from "@/components/Home/CompanyLogos";
import StatsSection from "@/components/Home/StatsSection";
import Lenis from 'lenis';

export default function HomeContent() {
    const dispatch = useDispatch();

    useEffect(() => {
        // Initialize Lenis Smooth Scroll
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    return (
        <div className="relative min-h-screen bg-white selection:bg-[#0d9488] selection:text-white font-poppins antialiased">
            <main className="relative">
                {/* Hero — full-viewport, navbar floats above */}
                <section className="relative w-full overflow-hidden z-0">
                    <Hero />
                </section>

                {/* Stats / About strip */}
                <StatsSection />

                {/* Remaining sections — all dark */}
                <WhatWeProvide />
                <MissionSection />
                <CompanyLogos />
                <TestimonialSection />
            </main>
        </div>
    );
}
