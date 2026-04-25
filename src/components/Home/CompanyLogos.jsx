"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const tools = [
  "Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS",
  "TypeScript", "PostgreSQL", "Figma", "AWS", "Docker", "Redux", "Prisma",
];

const CompanyLogos = () => {
  const { language } = useLanguage();
  const isBn = language === "bn";
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-14 bg-[#f9f9f9] border-y border-gray-100">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <motion.p
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-[10px] font-bold tracking-[0.25em] uppercase text-gray-400 mb-8"
        >
          {isBn ? "আমি যে প্রযুক্তি ব্যবহার করি" : "Technologies I Work With"}
        </motion.p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#f9f9f9] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#f9f9f9] to-transparent z-10" />
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-3 w-max"
          >
            {[...tools, ...tools].map((tool, i) => (
              <span key={i}
                className="flex-shrink-0 px-5 py-2 rounded-full border border-gray-200 bg-white text-gray-500 text-[12px] font-semibold tracking-wide cursor-default select-none"
              >
                {tool}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CompanyLogos;
