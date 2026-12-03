import { motion } from "framer-motion";
import portrait from "../../assets/images/SelfPortrait.webp";
import { profile } from "../../data/profile";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-[100svh] w-full flex items-center justify-center px-6 pt-24 pb-16 md:py-24 overflow-hidden relative"
    >
      {/* Background pattern + glow */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(#e7e5e4_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full bg-emerald-500/[0.07] blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0.001, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="md:col-span-5 w-full max-w-[240px] sm:max-w-[300px] md:max-w-[340px] mx-auto relative order-1"
        >
          <div className="absolute -inset-4 border border-emerald-500/10 rounded-[2.5rem] pointer-events-none hidden sm:block" />
          <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden border border-emerald-800/30 bg-emerald-900/10 shadow-2xl group">
            <img
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              width="900"
              height="1200"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-3xl border border-white/5 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-70" />

            {/* Current role badge */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 rounded-xl sm:rounded-2xl border border-emerald-500/20 bg-ink/70 backdrop-blur-md px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400/90">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Currently
              </div>
              <p className="mt-1 text-[13px] sm:text-sm text-stone-200 leading-snug text-pretty">
                {profile.current.role} <span className="text-stone-400">at</span> {profile.current.org}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0.001, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="md:col-span-7 text-left flex flex-col items-start order-2"
        >
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-emerald-500/50" aria-hidden="true" />
            <p className="text-emerald-400 font-medium tracking-[0.15em] text-sm md:text-base uppercase">
              {profile.name}
            </p>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight mb-6 text-stone-100 leading-[1.05] text-balance">
            {profile.role}{" "}
            <span className="block mt-2 text-4xl sm:text-5xl lg:text-6xl text-stone-400 font-serif italic font-normal">
              {profile.roleAccent}
            </span>
          </h1>

          <p className="text-stone-400 text-lg leading-relaxed max-w-xl mb-10">
            {profile.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <motion.a
              href={profile.cv}
              download
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg bg-stone-200 text-ink font-semibold hover:bg-white transition-colors shadow-lg shadow-emerald-900/20"
            >
              Download CV
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path d="M10 3a1 1 0 0 1 1 1v7.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L9 11.6V4a1 1 0 0 1 1-1ZM4 15a1 1 0 0 1 1 1h10a1 1 0 1 1 0 2H5a2 2 0 0 1-2-2 1 1 0 0 1 1-1Z" />
              </svg>
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center py-3 px-6 rounded-lg border border-emerald-800/50 text-stone-300 font-medium hover:bg-emerald-900/20 hover:text-stone-100 transition-colors"
            >
              Get in touch
            </motion.a>
          </div>

          <div className="mt-12 pt-8 border-t border-emerald-900/30 w-full">
            <h2 className="text-emerald-300/70 text-xs font-mono tracking-[0.2em] uppercase mb-4">
              Core Stack
            </h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-stone-300/80">
              {profile.coreStack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
