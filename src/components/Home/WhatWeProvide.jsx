"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { LuLayoutGrid, LuCode, LuHeadphones, LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const services = [
  {
    number: "01", icon: LuLayoutGrid,
    titleEn: "Premium Design",     titleBn: "প্রিমিয়াম ডিজাইন",
    descEn: "Pixel-perfect UI/UX designs crafted to elevate your brand and drive real conversions online.",
    descBn: "ব্র্যান্ড উন্নত করতে এবং রূপান্তর বাড়াতে তৈরি নিখুঁত UI/UX ডিজাইন।",
    href: "/website",
  },
  {
    number: "02", icon: LuCode,
    titleEn: "Custom Development", titleBn: "কাস্টম ডেভেলপমেন্ট",
    descEn: "Full-stack web and software solutions built with modern technologies for maximum performance.",
    descBn: "সর্বোচ্চ পারফরমেন্সের জন্য আধুনিক প্রযুক্তিতে নির্মিত ফুল-স্ট্যাক সমাধান।",
    href: "/website",
  },
  {
    number: "03", icon: LuHeadphones,
    titleEn: "Lifetime Support",   titleBn: "আজীবন সাপোর্ট",
    descEn: "Dedicated after-delivery support to ensure your digital products stay fast and secure always.",
    descBn: "ডেলিভারির পরেও ডেডিকেটেড সাপোর্ট — আপনার প্রোডাক্ট সবসময় দ্রুত ও নিরাপদ।",
    href: "/contact",
  },
];

const WhatWeProvide = () => {
  const { language } = useLanguage();
  const isBn = language === "bn";
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-[#f9f9f9]">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#0d9488] mb-4">
              <span className="w-6 h-px bg-[#0d9488]" />
              {isBn ? "আমার সেবাসমূহ" : "What I Provide"}
            </span>
            <h2 className="text-5xl sm:text-6xl font-black font-teko uppercase leading-[0.9]">
              <span className="text-gray-900">{isBn ? "সেরা ডিজিটাল" : "Top-Tier Digital"}</span><br />
              <span className="text-[#C4EE18] [-webkit-text-stroke:1.5px_#a8cc00]">{isBn ? "সমাধান" : "Solutions"}</span>
            </h2>
          </div>
          <Link href="/about"
            className="self-start lg:self-auto flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-full text-gray-500 hover:border-gray-900 hover:text-gray-900 text-sm font-semibold transition-all duration-300 group"
          >
            {isBn ? "আরও জানুন" : "About Me"}
            <LuArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 36 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-lg hover:shadow-gray-200 hover:border-gray-200 transition-all duration-300 overflow-hidden"
            >
              <span className="block text-[11px] font-black tracking-[0.2em] text-gray-300 mb-5 font-teko">{s.number}</span>
              <div className="w-[48px] h-[48px] rounded-xl flex items-center justify-center mb-6 bg-gray-50 border border-gray-100 group-hover:bg-[#C4EE18]/10 group-hover:border-[#C4EE18]/30 transition-all duration-300">
                <s.icon size={20} className="text-gray-400 group-hover:text-[#0d9488] transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-black font-teko uppercase text-gray-900 mb-2">{isBn ? s.titleBn : s.titleEn}</h3>
              <p className="text-[14px] text-gray-500 leading-relaxed mb-7">{isBn ? s.descBn : s.descEn}</p>
              <Link href={s.href}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-gray-400 group-hover:text-[#0d9488] transition-colors duration-300"
              >
                {isBn ? "বিস্তারিত" : "Explore"} <LuArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C4EE18] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeProvide;
