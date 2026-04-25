"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

// ── Animated Counter ─────────────────────────────────────────────────────────
const Counter = ({ target, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

// ── Data ──────────────────────────────────────────────────────────────────────
const stats = [
  {
    value: 5,
    suffix: "+",
    labelEn: "Years Experience",
    labelBn: "বছরের অভিজ্ঞতা",
  },
  {
    value: 120,
    suffix: "+",
    labelEn: "Projects Completed",
    labelBn: "সম্পন্ন প্রজেক্ট",
  },
  {
    value: 80,
    suffix: "+",
    labelEn: "Happy Clients",
    labelBn: "সন্তুষ্ট ক্লায়েন্ট",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────
const StatsSection = () => {
  const { language } = useLanguage();
  const isBn = language === "bn";
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-gray-50 overflow-hidden"
    >
      {/* Subtle teal glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-32 -right-20 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(13,148,136,0.07) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, #d1d5db 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            opacity: 0.55,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-10 lg:px-16 py-20 lg:py-28">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center"
        >
          {/* ── LEFT COLUMN ──────────────────────────────────────────────── */}
          <div className="flex flex-col gap-7 lg:pr-16">
            {/* tag */}
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 w-fit text-[11px] font-black uppercase tracking-[0.22em] text-[#0d9488]"
            >
              <span className="block w-6 h-[2px] bg-[#0d9488]" />
              {isBn ? "আমার সম্পর্কে" : "About Me"}
            </motion.span>

            {/* heading */}
            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-black font-teko uppercase text-gray-900 leading-tight"
            >
              {isBn ? (
                <>
                  <span className="text-gray-900">একজন</span>
                  <br />
                  <span className="text-[#C4EE18]">ক্রিয়েটিভ</span>
                  <br />
                  <span className="text-gray-900">ডিজাইনার</span>
                </>
              ) : (
                <>
                  <span className="text-gray-900">A Creative</span>
                  <br />
                  <span className="text-[#C4EE18]">Web Designer</span>
                  <br />
                  <span className="text-gray-900">&amp; Developer</span>
                </>
              )}
            </motion.h2>

            {/* description */}
            <motion.p
              variants={fadeUp}
              className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-sm"
            >
              {isBn
                ? "আফসানা মিমি একজন দক্ষ ওয়েব ডিজাইনার ও ডেভেলপার। তিনি ইউজার-ফ্রেন্ডলি ইন্টারফেস, ব্র্যান্ডিং এবং ফুল-স্ট্যাক ডেভেলপমেন্টে বিশেষ দক্ষতা রাখেন।"
                : "Afsana Mimi is a skilled web designer & developer specializing in user-friendly interfaces, branding, and full-stack development — turning ideas into stunning digital experiences."}
            </motion.p>

            {/* experience badge */}
            <motion.div variants={fadeUp} className="flex items-center gap-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#0d9488] text-white text-xl font-black font-teko">
                5+
              </div>
              <span className="text-gray-900 font-bold text-lg font-teko uppercase tracking-widest">
                {isBn ? "বছরের অভিজ্ঞতা" : "Years of Experience"}
              </span>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN ─────────────────────────────────────────────── */}
          <div className="relative flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
            {/* person image */}
            <motion.div
              variants={fadeUp}
              className="relative w-64 sm:w-72 lg:w-80 flex-shrink-0 mx-auto lg:mx-0"
            >
              {/* accent ring */}
              <div
                className="absolute -inset-3 rounded-2xl opacity-30"
                style={{
                  background:
                    "linear-gradient(135deg, #0d9488 0%, transparent 60%)",
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=85&auto=format&fit=crop"
                alt="Afsana Mimi - Web Designer"
                className="relative w-full h-80 sm:h-96 object-cover object-top rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
              {/* floating label */}
              <div className="absolute -bottom-4 -left-4 bg-[#0d9488] text-white text-xs font-black uppercase tracking-widest px-4 py-2 rounded-lg shadow-lg">
                {isBn ? "ফ্রিল্যান্সার" : "Freelancer"}
              </div>
            </motion.div>

            {/* stats list */}
            <motion.div
              variants={containerVariants}
              className="flex flex-col gap-6 lg:pl-12 w-full"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex items-center gap-5 group"
                >
                  <div className="text-5xl sm:text-6xl font-black font-teko leading-none w-28 flex-shrink-0 text-gray-900">
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
                      {isBn ? stat.labelBn : stat.labelEn}
                    </p>
                    <span className="block mt-1.5 w-8 h-[2px] bg-[#0d9488] group-hover:w-16 transition-all duration-500" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
