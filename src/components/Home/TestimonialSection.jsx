"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

const testimonials = [
  {
    nameEn: "Rahim Uddin",      nameBn: "রহিম উদ্দিন",
    roleEn: "CEO, TechBD",      roleBn: "সিইও, টেকবিডি",
    contentEn: "Afsana Mimi delivered an exceptional portfolio site. Clean code, beautiful design, and outstanding support throughout.",
    contentBn: "আফসানা মিমি একটি অসাধারণ পোর্টফোলিও সাইট ডেলিভারি দিয়েছেন। পরিষ্কার কোড, সুন্দর ডিজাইন এবং দুর্দান্ত সাপোর্ট।",
    rating: 5,
  },
  {
    nameEn: "Nusrat Jahan",     nameBn: "নুসরাত জাহান",
    roleEn: "Founder, StyleBD", roleBn: "ফাউন্ডার, স্টাইলবিডি",
    contentEn: "The e-commerce solution she built transformed our business. Sales doubled within the first month of launch.",
    contentBn: "তিনি যে ই-কমার্স সমাধান তৈরি করেছেন তা আমাদের ব্যবসাকে রূপান্তরিত করেছে। প্রথম মাসেই বিক্রি দ্বিগুণ হয়েছে।",
    rating: 5,
  },
  {
    nameEn: "Kamal Hossain",    nameBn: "কামাল হোসেন",
    roleEn: "Director, EduCorp", roleBn: "পরিচালক, এডুকর্প",
    contentEn: "Professional, fast, and creative. The IELTS platform she built is exactly what we envisioned — and more.",
    contentBn: "পেশাদার, দ্রুত এবং সৃজনশীল। তিনি যে IELTS প্ল্যাটফর্ম তৈরি করেছেন তা আমাদের কল্পনার চেয়েও ভালো।",
    rating: 5,
  },
];

/* ONE dark section — the only dark bg on the page */
const TestimonialSection = () => {
  const { language } = useLanguage();
  const isBn = language === "bn";
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-[#111111]">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">

        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-14">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C4EE18] mb-4">
            <span className="w-6 h-px bg-[#C4EE18]" />
            {isBn ? "ক্লায়েন্টদের কথা" : "Client Testimonials"}
          </span>
          <h2 className="text-5xl sm:text-6xl font-black font-teko uppercase leading-[0.9]">
            <span className="text-white">{isBn ? "কী বলছেন" : "What They"}</span><br />
            <span className="text-[#C4EE18]">{isBn ? "ক্লায়েন্টরা" : "Say About Me"}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 36 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group p-7 rounded-2xl bg-white/5 border border-white/8 hover:bg-white/8 hover:border-white/14 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-4xl font-black font-serif leading-none select-none text-white/10">"</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-[#C4EE18] text-sm">★</span>
                  ))}
                </div>
              </div>
              <p className="text-[14px] text-white/60 leading-relaxed mb-7">
                {isBn ? t.contentBn : t.contentEn}
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-white/8">
                <div className="w-9 h-9 rounded-full bg-[#C4EE18] flex items-center justify-center flex-shrink-0 text-gray-900 text-sm font-black font-teko uppercase">
                  {(isBn ? t.nameBn : t.nameEn)[0]}
                </div>
                <div>
                  <p className="text-[13px] font-bold text-white font-teko uppercase tracking-wide">
                    {isBn ? t.nameBn : t.nameEn}
                  </p>
                  <p className="text-[10px] text-white/35 uppercase tracking-widest">
                    {isBn ? t.roleBn : t.roleEn}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5, duration: 0.6 }} className="flex justify-center mt-12">
          <Link href="/happy-clients"
            className="flex items-center gap-2 text-sm font-semibold text-white/35 hover:text-white transition-colors duration-300 group"
          >
            {isBn ? "সকল রিভিউ দেখুন" : "View All Reviews"}
            <LuArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;
