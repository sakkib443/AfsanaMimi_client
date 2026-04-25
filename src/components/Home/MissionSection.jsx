"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";

const stats = [
  { numEn: "100%", numBn: "১০০%", labelEn: "Client Satisfaction", labelBn: "ক্লায়েন্ট সন্তুষ্টি" },
  { numEn: "5+",   numBn: "৫+",   labelEn: "Years Experience",    labelBn: "বছরের অভিজ্ঞতা" },
  { numEn: "24/7", numBn: "২৪/৭", labelEn: "Support Available",   labelBn: "সাপোর্ট" },
  { numEn: "120+", numBn: "১২০+", labelEn: "Projects Completed",  labelBn: "প্রজেক্ট সম্পন্ন" },
];

const MissionSection = () => {
  const { language } = useLanguage();
  const isBn = language === "bn";
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          <motion.div initial={{ opacity: 0, x: -32 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#0d9488] mb-4">
              <span className="w-6 h-px bg-[#0d9488]" />
              {isBn ? "আমার মিশন" : "My Mission"}
            </span>
            <h2 className="text-5xl sm:text-6xl font-black font-teko uppercase leading-[0.9] mb-7">
              <span className="text-gray-900">{isBn ? "মানের সাথে" : "Quality Meets"}</span><br />
              <span className="text-[#C4EE18] [-webkit-text-stroke:1.5px_#a8cc00]">{isBn ? "উদ্ভাবন" : "Innovation"}</span>
            </h2>
            <p className="text-[15px] text-gray-500 leading-relaxed mb-4 max-w-md">
              {isBn
                ? "আমি বিশ্বাস করি প্রতিটি ব্যবসার একটি শক্তিশালী ডিজিটাল উপস্থিতি প্রাপ্য। সেরা মানের ডিজিটাল সমাধান দিয়ে আপনার ব্যবসাকে অনলাইনে সফল করাই আমার লক্ষ্য।"
                : "I believe every business deserves a powerful digital presence. My goal is to deliver high-quality digital solutions that help your business succeed online."}
            </p>
            <p className="text-[14px] text-gray-400 leading-relaxed mb-9 max-w-md">
              {isBn
                ? "প্রতিটি প্রোজেক্টে আমি শুধু কোড লিখি না — আমি আপনার ব্যবসার ভবিষ্যৎ তৈরি করি।"
                : "In every project, I don't just write code — I architect the digital foundation for your business success."}
            </p>
            <Link href="/about"
              className="inline-flex items-center gap-2 px-7 py-3 bg-gray-900 text-white rounded-full text-sm font-bold hover:bg-gray-700 transition-all duration-300 group"
            >
              {isBn ? "আরও জানুন" : "Learn More"}
              <LuArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.12 + i * 0.09, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group p-6 rounded-2xl border border-gray-100 bg-[#f9f9f9] hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <p className="text-4xl font-black font-teko leading-none mb-1.5 text-gray-900">
                  {isBn ? item.numBn : item.numEn}
                </p>
                <p className="text-[11px] text-gray-400 uppercase tracking-[0.14em] font-bold">
                  {isBn ? item.labelBn : item.labelEn}
                </p>
                <span className="block mt-3 w-6 h-[2px] bg-[#C4EE18] group-hover:w-12 transition-all duration-400" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
