"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaBehance,
} from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";

// ── slide data ──────────────────────────────────────────────────────────────
const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1800&q=90&auto=format&fit=crop",
    gradient: "from-[#0d7377]/70 via-transparent to-[#f97316]/60",
    titleLine1: "AFSANA",
    titleLine2: "MIMI",
    tag: "Web Designer & Developer",
    accent: "#0d9488",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1800&q=90&auto=format&fit=crop",
    gradient: "from-[#7c3aed]/70 via-transparent to-[#db2777]/60",
    titleLine1: "CREATIVE",
    titleLine2: "PORTFOLIO",
    tag: "UI / UX & Branding",
    accent: "#7c3aed",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1800&q=90&auto=format&fit=crop",
    gradient: "from-[#1e3a5f]/80 via-transparent to-[#0d7377]/60",
    titleLine1: "DIGITAL",
    titleLine2: "SOLUTIONS",
    tag: "Full-Stack Development",
    accent: "#0ea5e9",
  },
];

const socials = [
  { icon: FaFacebookF,  href: "#", label: "Facebook" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaYoutube,    href: "#", label: "YouTube"  },
  { icon: FaBehance,    href: "#", label: "Behance"  },
  { icon: FiInstagram,  href: "#", label: "Instagram"},
];

// ── helpers ─────────────────────────────────────────────────────────────────
const wrap = (idx, len) => ((idx % len) + len) % len;

// ── component ────────────────────────────────────────────────────────────────
const Hero = () => {
  const { language } = useLanguage();
  const isBn = language === "bn";

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev
  const [dragging, setDragging] = useState(false);

  const goTo = useCallback(
    (idx) => {
      setDirection(idx > current ? 1 : -1);
      setCurrent(wrap(idx, slides.length));
    },
    [current]
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // auto-play every 6 s
  useEffect(() => {
    const t = setTimeout(next, 6000);
    return () => clearTimeout(t);
  }, [current, next]);

  const slide = slides[current];

  // framer variants
  const imgVariants = {
    enter: (d) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } },
    exit:  (d) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }),
  };

  const textVariants = {
    enter:  { opacity: 0, y: 60 },
    center: { opacity: 1, y: 0,  transition: { duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] } },
    exit:   { opacity: 0, y: -40, transition: { duration: 0.4 } },
  };

  const tagVariants = {
    enter:  { opacity: 0, letterSpacing: "0.3em" },
    center: { opacity: 1, letterSpacing: "0.15em", transition: { duration: 0.7, delay: 0.5 } },
    exit:   { opacity: 0, transition: { duration: 0.3 } },
  };

  return (
    <section className="relative w-full overflow-hidden bg-black"
      style={{ height: "calc(100vh - 0px)", minHeight: 560 }}>

      {/* ── SLIDES ──────────────────────────────────────────────────────── */}
      <AnimatePresence custom={direction} initial={false}>
        <motion.div
          key={slide.id}
          custom={direction}
          variants={imgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragStart={() => setDragging(true)}
          onDragEnd={(_, info) => {
            setDragging(false);
            if (info.offset.x < -60) next();
            else if (info.offset.x > 60) prev();
          }}
        >
          {/* BG image */}
          <img
            src={slide.image}
            alt={slide.titleLine1}
            className="w-full h-full object-cover object-center select-none"
            draggable={false}
          />

          {/* colour gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />

          {/* dark vignette bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* ── PROFESSIONAL BORDER FRAME ────────────────────────────────────── */}
      <div
        className="absolute z-20 pointer-events-none"
        style={{ top: 74, left: 32, right: 62, bottom: 55 }}
      >
        {/* ─── 4 BORDER LINES ─── */}
        {/* Top */}
        <span style={{
          position:"absolute", top:0, left:0, height:1,
          background:"rgba(255,255,255,0.22)",
          animation:"bH 1.6s cubic-bezier(0.76,0,0.24,1) forwards",
        }}/>
        {/* Bottom */}
        <span style={{
          position:"absolute", bottom:0, right:0, height:1,
          background:"rgba(255,255,255,0.22)",
          animation:"bH 1.6s 0.25s cubic-bezier(0.76,0,0.24,1) forwards",
        }}/>
        {/* Left */}
        <span style={{
          position:"absolute", top:0, left:0, width:1,
          background:"rgba(255,255,255,0.22)",
          animation:"bV 1.6s 0.1s cubic-bezier(0.76,0,0.24,1) forwards",
        }}/>
        {/* Right */}
        <span style={{
          position:"absolute", bottom:0, right:0, width:1,
          background:"rgba(255,255,255,0.22)",
          animation:"bV 1.6s 0.35s cubic-bezier(0.76,0,0.24,1) forwards",
        }}/>

        {/* ─── L-SHAPED CORNER BRACKETS ─── */}
        {/* Top-left */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none"
          style={{position:"absolute",top:-1,left:-1,overflow:"visible"}}>
          <path d="M 28 0 L 0 0 L 0 28"
            stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" fill="none"
            strokeLinecap="square"
            strokeDasharray="56" strokeDashoffset="56"
            style={{animation:"cDraw 0.7s 0.9s ease forwards"}}/>
        </svg>
        {/* Top-right */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none"
          style={{position:"absolute",top:-1,right:-1,overflow:"visible"}}>
          <path d="M 0 0 L 28 0 L 28 28"
            stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" fill="none"
            strokeLinecap="square"
            strokeDasharray="56" strokeDashoffset="56"
            style={{animation:"cDraw 0.7s 1.0s ease forwards"}}/>
        </svg>
        {/* Bottom-left */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none"
          style={{position:"absolute",bottom:-1,left:-1,overflow:"visible"}}>
          <path d="M 28 28 L 0 28 L 0 0"
            stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" fill="none"
            strokeLinecap="square"
            strokeDasharray="56" strokeDashoffset="56"
            style={{animation:"cDraw 0.7s 1.1s ease forwards"}}/>
        </svg>
        {/* Bottom-right */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none"
          style={{position:"absolute",bottom:-1,right:-1,overflow:"visible"}}>
          <path d="M 0 28 L 28 28 L 28 0"
            stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" fill="none"
            strokeLinecap="square"
            strokeDasharray="56" strokeDashoffset="56"
            style={{animation:"cDraw 0.7s 1.2s ease forwards"}}/>
        </svg>

        {/* ─── MID-SIDE TICK MARKS ─── */}
        {/* Top-center tick */}
        <span style={{
          position:"absolute", top:-4, left:"50%", transform:"translateX(-50%)",
          width:1, height:8, background:"rgba(255,255,255,0.5)",
          animation:"fadeIn 0.5s 1.4s ease forwards", opacity:0,
        }}/>
        {/* Bottom-center tick */}
        <span style={{
          position:"absolute", bottom:-4, left:"50%", transform:"translateX(-50%)",
          width:1, height:8, background:"rgba(255,255,255,0.5)",
          animation:"fadeIn 0.5s 1.5s ease forwards", opacity:0,
        }}/>
        {/* Left-center tick */}
        <span style={{
          position:"absolute", left:-4, top:"50%", transform:"translateY(-50%)",
          width:8, height:1, background:"rgba(255,255,255,0.5)",
          animation:"fadeIn 0.5s 1.4s ease forwards", opacity:0,
        }}/>
        {/* Right-center tick */}
        <span style={{
          position:"absolute", right:-4, top:"50%", transform:"translateY(-50%)",
          width:8, height:1, background:"rgba(255,255,255,0.5)",
          animation:"fadeIn 0.5s 1.5s ease forwards", opacity:0,
        }}/>

        {/* ─── CORNER DOTS ─── */}
        {[
          {top:-2,left:-2},{top:-2,right:-2},
          {bottom:-2,left:-2},{bottom:-2,right:-2},
        ].map((pos, i) => (
          <span key={i} style={{
            position:"absolute", ...pos,
            width:4, height:4, borderRadius:"50%",
            background:"rgba(255,255,255,0.8)",
            animation:`fadeIn 0.4s ${1.2 + i*0.05}s ease forwards`, opacity:0,
            boxShadow:"0 0 6px rgba(255,255,255,0.6)",
          }}/>
        ))}
      </div>

      {/* ── KEYFRAMES ────────────────────────────────────────────────────── */}
      <style>{`
        @keyframes bH {
          from { width: 0% }
          to   { width: 100% }
        }
        @keyframes bV {
          from { height: 0% }
          to   { height: 100% }
        }
        @keyframes cDraw {
          from { stroke-dashoffset: 56 }
          to   { stroke-dashoffset: 0 }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.5) }
          to   { opacity: 1; transform: scale(1) }
        }
      `}</style>
      {/* ── CENTERED TITLE ──────────────────────────────────────────────── */}

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={`tag-${slide.id}`}
            variants={tagVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="mb-3 text-white/80 text-xs font-bold uppercase tracking-[0.18em] font-teko"
          >
            {slide.tag}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={`title-${slide.id}`}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="text-center"
          >
            <h1
              className="font-black font-teko uppercase text-white leading-none select-none"
              style={{
                fontSize: "clamp(3.5rem, 11vw, 10rem)",
                textShadow: "0 4px 40px rgba(0,0,0,0.6)",
              }}
            >
              {slide.titleLine1}
              <span
                className="block"
                style={{ color: slide.accent }}
              >
                {slide.titleLine2}
              </span>
            </h1>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── LEFT ROTATED LABEL ──────────────────────────────────────────── */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center">
        <div
          className="relative"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          <span className="text-[10px] font-black uppercase tracking-[0.35em] text-white/50 rotate-180 inline-block py-4 px-3 border-l border-white/10">
            {isBn ? "আমার পোর্টফোলিও" : "MY PORTFOLIO"}
          </span>
        </div>
      </div>

      {/* ── RIGHT SOCIALS ───────────────────────────────────────────────── */}
      <div className="absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-3">
        {socials.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white/70 hover:bg-white hover:text-black transition-all duration-300 hover:scale-110"
          >
            <Icon size={14} />
          </a>
        ))}
      </div>

      {/* ── SLIDE DOTS ──────────────────────────────────────────────────── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="transition-all duration-500 rounded-full"
            style={{
              width: i === current ? 28 : 8,
              height: 8,
              background: i === current ? slide.accent : "rgba(255,255,255,0.4)",
            }}
          />
        ))}
      </div>

      {/* ── PREV / NEXT ─────────────────────────────────────────────────── */}
      <div className="absolute bottom-5 left-0 right-0 z-20 flex items-center justify-between px-6 lg:px-16">
        <button
          onClick={prev}
          className="flex items-center gap-3 text-white/60 hover:text-white transition-colors duration-300 group"
        >
          {/* left arrow */}
          <svg width="40" height="12" viewBox="0 0 40 12" fill="none"
            className="group-hover:-translate-x-1 transition-transform duration-300">
            <path d="M0 6h38M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-[11px] font-black uppercase tracking-widest font-teko">
            {isBn ? "পূর্ববর্তী" : "PREV"}
          </span>
        </button>

        {/* slide counter */}
        <span className="text-white/40 text-[11px] font-bold font-teko tracking-widest">
          {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>

        <button
          onClick={next}
          className="flex items-center gap-3 text-white/60 hover:text-white transition-colors duration-300 group"
        >
          <span className="text-[11px] font-black uppercase tracking-widest font-teko">
            {isBn ? "পরবর্তী" : "NEXT"}
          </span>
          {/* right arrow */}
          <svg width="40" height="12" viewBox="0 0 40 12" fill="none"
            className="group-hover:translate-x-1 transition-transform duration-300">
            <path d="M40 6H2M34 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* ── PROGRESS BAR ────────────────────────────────────────────────── */}
      <motion.div
        key={`progress-${current}`}
        className="absolute bottom-0 left-0 h-[3px] z-30"
        style={{ background: slide.accent }}
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 6, ease: "linear" }}
      />
    </section>
  );
};

export default Hero;
