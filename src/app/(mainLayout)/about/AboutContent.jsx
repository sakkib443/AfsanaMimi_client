"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import {
  LuArrowRight, LuArrowUpRight,
  LuLayoutGrid, LuCode, LuHeadphones,
  LuCircleCheck
} from "react-icons/lu";

const skills = [
  { labelEn: "UI / UX Design",          labelBn: "UI/UX ডিজাইন" },
  { labelEn: "Next.js Development",     labelBn: "Next.js ডেভেলপমেন্ট" },
  { labelEn: "Full-Stack Engineering",  labelBn: "ফুল-স্ট্যাক ইঞ্জিনিয়ারিং" },
  { labelEn: "Branding & Identity",     labelBn: "ব্র্যান্ডিং ও আইডেন্টিটি" },
  { labelEn: "E-commerce Solutions",    labelBn: "ই-কমার্স সমাধান" },
  { labelEn: "24/7 Client Support",     labelBn: "২৪/৭ সাপোর্ট" },
];

const services = [
  {
    icon: LuLayoutGrid,
    titleEn: "Premium Design",      titleBn: "প্রিমিয়াম ডিজাইন",
    descEn:  "Pixel-perfect UI/UX that elevates your brand and converts visitors into customers.",
    descBn:  "আপনার ব্র্যান্ডকে উন্নত করতে এবং ভিজিটর থেকে কাস্টমার তৈরি করতে নিখুঁত ডিজাইন।",
  },
  {
    icon: LuCode,
    titleEn: "Custom Development",  titleBn: "কাস্টম ডেভেলপমেন্ট",
    descEn:  "Full-stack solutions built with modern tech for performance, security, and scale.",
    descBn:  "পারফরমেন্স, নিরাপত্তা এবং স্কেলের জন্য আধুনিক প্রযুক্তিতে নির্মিত সমাধান।",
  },
  {
    icon: LuHeadphones,
    titleEn: "Lifetime Support",    titleBn: "আজীবন সাপোর্ট",
    descEn:  "Ongoing support and maintenance so your product stays fast, safe and up-to-date.",
    descBn:  "ডেলিভারির পরেও আপনার প্রোডাক্ট যাতে সর্বদা দ্রুত ও নিরাপদ থাকে তার নিশ্চয়তা।",
  },
];

export default function AboutContent() {
  const { language } = useLanguage();
  const isBn = language === "bn";

  const ref1 = useRef(null); const v1 = useInView(ref1, { once: true, margin: "-80px" });
  const ref2 = useRef(null); const v2 = useInView(ref2, { once: true, margin: "-80px" });
  const ref3 = useRef(null); const v3 = useInView(ref3, { once: true, margin: "-80px" });

  return (
    <div className="bg-white font-poppins antialiased">

      {/* ════════════════════════════════════════
          SECTION 1 — HERO / INTRO
          bg: white  |  two-column
      ════════════════════════════════════════ */}
      <section ref={ref1} className="relative pt-36 pb-28 bg-white overflow-hidden">
        {/* faint dot grid */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, #e5e7eb 1px, transparent 1px)", backgroundSize: "28px 28px", opacity: 0.6 }} />

        <div className="relative max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={v1 ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.75 }}>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#0d9488] mb-5">
                <span className="w-6 h-px bg-[#0d9488]" />
                {isBn ? "আমার সম্পর্কে" : "About Me"}
              </span>

              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black font-teko uppercase leading-[0.85] mb-7">
                <span className="text-gray-900">{isBn ? "আফসানা" : "Afsana"}</span><br />
                <span className="text-[#C4EE18] [-webkit-text-stroke:2px_#a8cc00]">{isBn ? "মিমি" : "Mimi"}</span>
              </h1>

              <p className="text-[15px] text-gray-500 leading-relaxed mb-6 max-w-md">
                {isBn
                  ? "আমি একজন দক্ষ ওয়েব ডিজাইনার ও ডেভেলপার। ৫+ বছরের অভিজ্ঞতায় আমি ১২০+ প্রজেক্ট সফলভাবে সম্পন্ন করেছি। আধুনিক প্রযুক্তি ও সৃজনশীল ডিজাইনের মাধ্যমে ব্যবসাকে ডিজিটাল সাফল্যে নিয়ে যাওয়াই আমার লক্ষ্য।"
                  : "I'm a skilled web designer and developer with 5+ years of experience delivering 120+ successful projects. I combine modern technology with creative design to help businesses achieve real digital success."}
              </p>

              {/* Skills checklist */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-10">
                {skills.map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px] text-gray-600 font-medium">
                    <LuCircleCheck size={14} className="text-[#0d9488] flex-shrink-0" />
                    {isBn ? s.labelBn : s.labelEn}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <Link href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-gray-900 text-white text-sm font-bold rounded-full hover:bg-[#C4EE18] hover:text-gray-900 transition-all duration-300 group"
                >
                  {isBn ? "যোগাযোগ করুন" : "Hire Me"}
                  <LuArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link href="/website"
                  className="inline-flex items-center gap-2 px-7 py-3 border border-gray-200 text-gray-600 text-sm font-semibold rounded-full hover:border-gray-400 hover:text-gray-900 transition-all duration-300 group"
                >
                  {isBn ? "কাজ দেখুন" : "My Work"}
                  <LuArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* RIGHT — photo + floating stats */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={v1 ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.75, delay: 0.1 }}
              className="relative flex justify-center lg:justify-end"
            >
              {/* Image */}
              <div className="relative w-72 sm:w-80 lg:w-96">
                <div className="absolute -inset-3 rounded-3xl bg-[#C4EE18]/20" />
                <img
                  src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=700&q=85&auto=format&fit=crop&crop=top"
                  alt="Afsana Mimi — Web Designer & Developer"
                  className="relative w-full h-[440px] object-cover object-top rounded-2xl shadow-xl"
                />
                {/* floating experience badge */}
                <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg px-5 py-4 border border-gray-100">
                  <p className="text-3xl font-black font-teko text-gray-900 leading-none">5+</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-0.5">{isBn ? "বছরের অভিজ্ঞতা" : "Years Exp."}</p>
                </div>
                {/* floating projects badge */}
                <div className="absolute -top-5 -right-5 bg-[#C4EE18] rounded-2xl shadow-lg px-5 py-4">
                  <p className="text-3xl font-black font-teko text-gray-900 leading-none">120+</p>
                  <p className="text-[10px] text-gray-800 uppercase tracking-widest font-bold mt-0.5">{isBn ? "প্রজেক্ট" : "Projects"}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 2 — SERVICES
          bg: #f9f9f9  |  three cards
      ════════════════════════════════════════ */}
      <section ref={ref2} className="py-24 bg-[#f9f9f9]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">

          <motion.div initial={{ opacity: 0, y: 24 }} animate={v2 ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65 }} className="mb-14">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#0d9488] mb-4">
              <span className="w-6 h-px bg-[#0d9488]" />
              {isBn ? "আমি যা করি" : "What I Do"}
            </span>
            <h2 className="text-5xl sm:text-6xl font-black font-teko uppercase leading-[0.9]">
              <span className="text-gray-900">{isBn ? "আমার সেবাসমূহ" : "My Services"}</span><br />
              <span className="text-[#C4EE18] [-webkit-text-stroke:1.5px_#a8cc00]">{isBn ? "এক নজরে" : "At a Glance"}</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 36 }} animate={v2 ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-lg hover:shadow-gray-200 hover:border-gray-200 transition-all duration-300 overflow-hidden relative"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gray-50 border border-gray-100 group-hover:bg-[#C4EE18]/15 group-hover:border-[#C4EE18]/30 transition-all duration-300">
                  <s.icon size={20} className="text-gray-400 group-hover:text-[#0d9488] transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-black font-teko uppercase text-gray-900 mb-2">{isBn ? s.titleBn : s.titleEn}</h3>
                <p className="text-[14px] text-gray-500 leading-relaxed">{isBn ? s.descBn : s.descEn}</p>
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C4EE18] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 3 — CTA
          bg: #111  |  dark, centered
      ════════════════════════════════════════ */}
      <section ref={ref3} className="py-28 bg-[#111111] relative overflow-hidden">
        {/* subtle grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "50px 50px" }} />
        {/* lime glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(196,238,24,0.07) 0%, transparent 70%)" }} />

        <div className="relative max-w-screen-xl mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={v3 ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C4EE18] mb-6">
              <span className="w-6 h-px bg-[#C4EE18]" />
              {isBn ? "একসাথে কাজ করি" : "Let's Work Together"}
              <span className="w-6 h-px bg-[#C4EE18]" />
            </span>

            <h2 className="text-6xl sm:text-7xl lg:text-[7rem] font-black font-teko uppercase leading-[0.85] text-white mb-6">
              {isBn ? "আপনার প্রজেক্ট" : "Start Your"}<br />
              <span className="text-[#C4EE18]">{isBn ? "শুরু করি?" : "Project Now"}</span>
            </h2>

            <p className="text-[15px] text-white/50 max-w-xl mx-auto mb-10 leading-relaxed">
              {isBn
                ? "আপনার স্বপ্নের ডিজিটাল প্রোডাক্ট তৈরি করতে আজই আমার সাথে যোগাযোগ করুন। আমরা একসাথে সেরাটা তৈরি করব।"
                : "Ready to build something exceptional? Let's talk about your project and bring your vision to life together."}
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#C4EE18] text-gray-900 text-sm font-black rounded-full hover:bg-white transition-all duration-300 group"
              >
                {isBn ? "যোগাযোগ করুন" : "Get in Touch"}
                <LuArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <Link href="/website"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/15 text-white text-sm font-semibold rounded-full hover:border-white/40 transition-all duration-300 group"
              >
                {isBn ? "কাজ দেখুন" : "View My Work"}
                <LuArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
