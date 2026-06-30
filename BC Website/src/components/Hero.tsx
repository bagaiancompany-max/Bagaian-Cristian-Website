import { motion, useReducedMotion } from "framer-motion";
import SplitText from "./react-bits/SplitText";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="acasa"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#F5F0E8]"
      aria-labelledby="hero-title"
    >
      <div className="wood-grain-overlay absolute inset-0 z-0" aria-hidden="true" />

      {/* Decorative large letter */}
      <div
        className="pointer-events-none absolute -left-20 -top-20 select-none font-display text-[30vw] font-bold leading-none text-[#6B4226]/[0.03] lg:left-auto lg:-right-12 lg:bottom-0 lg:top-auto lg:text-[34vw]"
        aria-hidden="true"
      >
        B
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center px-6 py-28 sm:px-10 lg:flex-row lg:px-16">
        {/* Left: Text content */}
        <div className="flex flex-1 flex-col justify-center lg:pr-16 xl:pr-24">
          <motion.p
            className="mb-6 font-measure text-[12px] uppercase tracking-[4px] text-[#A0522D]"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Tâmplar · Constructor · Meșter
          </motion.p>

          <h1
            id="hero-title"
            className="font-display text-[52px] leading-[1.08] text-[#6B4226] sm:text-[64px] lg:text-[76px] xl:text-[84px]"
          >
            <SplitText text="Bagaian" />
            <br />
            <span className="text-[#A0522D]">
              <SplitText text="Cristian" delay={0.15} />
            </span>
          </h1>

          <motion.p
            className="mt-6 max-w-lg font-display text-[22px] italic leading-[1.5] text-[#3D5A3D] sm:text-[26px]"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
          >
            „Din lemn și piatră, pentru viață”
          </motion.p>

          <motion.p
            className="mt-2 max-w-md font-sans text-[15px] leading-relaxed text-[#2C2420]/70"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6, ease: "easeOut" }}
          >
            Peste trei decenii de meșteșug în inima Transilvaniei — mobilier fin, structuri de lemn și piatră,
            lucrate cu mâna și cu sufletul.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
          >
            <a
              href="#lucrari"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#lucrari")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-[4px] bg-[#6B4226] px-7 py-3.5 font-measure text-[12px] uppercase tracking-[2px] text-[#F5F0E8] transition-all hover:bg-[#A0522D]"
            >
              Vezi lucrările
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-[4px] border border-[#6B4226]/40 px-7 py-3.5 font-measure text-[12px] uppercase tracking-[2px] text-[#6B4226] transition-all hover:border-[#6B4226] hover:bg-[#D4A574]/15"
            >
              Hai să vorbim
            </a>
          </motion.div>
        </div>

        {/* Right: Photo area */}
        <div className="mt-16 flex flex-1 justify-center lg:mt-0">
          <motion.div
            className="relative h-[420px] w-[320px] sm:h-[520px] sm:w-[400px] lg:h-[600px] lg:w-[460px]"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Decorative frame */}
            <div className="absolute -inset-3 rounded-[4px] border border-[#6B4226]/10" aria-hidden="true" />
            <div className="absolute -inset-6 rounded-[4px] border border-[#D4A574]/20" aria-hidden="true" />

            {/* Main photo placeholder */}
            <div className="relative h-full w-full overflow-hidden rounded-[4px] bg-[#D4A574]/25 shadow-[0_20px_60px_rgba(107,66,38,0.12)]">
              <div className="placeholder-grain absolute inset-0" aria-hidden="true" />
              {/* TODO: Replace src with /images/cristian.jpg */}
              <img
                src="/images/cristian-placeholder.svg"
                alt="Portret Bagaian Cristian"
                className="h-full w-full object-cover"
              />
              {/* Bottom gradient overlay for depth */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#F5F0E8]/60 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#despre"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#despre")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-measure text-[10px] uppercase tracking-[3px] text-[#6B4226]/50 transition-colors hover:text-[#6B4226]"
        animate={shouldReduceMotion ? undefined : { y: [0, 6, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>Derulează</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.a>
    </section>
  );
}
