import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen w-full bg-[#011611] flex items-center justify-center p-6 md:p-12 overflow-hidden relative font-sans text-stone-200"
    >
      {/* Background Pattern (Very Subtle) */}
      <div className="absolute inset-0 h-full w-full bg-[radial-gradient(#e7e5e4_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center">
        {/* LEFT COLUMN: Photo Area (Span 5 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="col-span-1 md:col-span-5 w-full max-w-[320px] mx-auto relative"
        >
          {/* Decorative Background Element */}
          <div className="absolute -inset-4 border border-emerald-500/10 rounded-[2.5rem] z-0 pointer-events-none hidden md:block" />

          {/* Photo Container */}
          <div className="relative z-10 aspect-[3/4] w-full rounded-3xl overflow-hidden border border-emerald-800/30 bg-emerald-900/10 backdrop-blur-sm shadow-2xl group">
            <img
              src="../src/assets/images/SelfPortrait.jpg"
              alt="Profile"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Subtle Inner Glow/Border */}
            <div className="absolute inset-0 rounded-3xl border border-white/5 pointer-events-none" />

            {/* Decoration Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#011611]/80 via-transparent to-transparent opacity-60" />
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Text Area (Span 7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="col-span-1 md:col-span-7 text-left flex flex-col items-start"
        >
          {/* Greeting Label */}
          <div className="mb-6 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-emerald-500/50"></span>
            <span className="text-emerald-400 font-medium tracking-wide text-2xl uppercase">
              Hello, I'm Ditya
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-stone-100 leading-[1.1]">
            Software Engineer <br />
            <span className="text-5xl text-stone-500 font-serif italic">
              & DevOps Enthusiast.
            </span>
          </h1>

          {/* Introduction Paragraph */}
          <p className="text-stone-400 text-lg leading-relaxed max-w-2xl mb-10">
            Computer Engineering student at Universitas Indonesia focusing on
            Software and Networking. Strategic experience as Vice President of
            AUAV UI and Network Lab Assistant has honed strong leadership,
            project management, and adaptive communication skills. Disciplined
            and a fast learner, I am ready to apply this blend of technical and
            managerial skills in a professional environment
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="py-3 px-4 w-44 rounded-lg bg-stone-200 text-[#011611] font-bold hover:bg-white transition-all shadow-lg shadow-emerald-900/20"
            >
              CV Download
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-44 rounded-lg border border-emerald-800/40 text-stone-300 font-medium hover:bg-emerald-900/20 hover:text-stone-100 transition-all backdrop-blur-sm"
            >
              Contact Me
            </motion.button>
          </div>

          {/* Tech Stack (Optional Micro-detail) */}
          <div className="mt-10 pt-8 border-t border-emerald-900/30 w-full">
            <p className="text-emerald-300/60 text-sm font-mono tracking-widest uppercase mb-4">
              Core Stack
            </p>
            <div className="flex gap-6 text-stone-300/80">
              {/* Simple text labels for stack - Icons can be added later */}
              <span>React</span>
              <span>Tailwind</span>
              <span>Node.js</span>
              <span>Docker</span>
              <span>SQL</span>
              <span>Spring Boot</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
