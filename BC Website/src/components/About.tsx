import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQueries";

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin || prefersReducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".about-paragraph",
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.25,
          scrollTrigger: {
            trigger: section,
            start: "top 64%",
          },
        },
      );
    }, section);

    return () => context.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="despre"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F0E8] px-6 py-28 sm:px-10 lg:px-16 xl:px-24"
      aria-labelledby="about-title"
    >
      <div className="wood-grain-overlay absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section label */}
        <motion.p
          className="font-measure text-[11px] uppercase tracking-[4px] text-[#A0522D]"
          initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          About the maker
        </motion.p>

        <div className="mt-8 grid gap-16 lg:grid-cols-5 lg:gap-20">
          {/* Left: text narrative */}
          <div className="lg:col-span-3">
            <h2
              id="about-title"
              className="font-display text-[44px] leading-[1.1] text-[#6B4226] sm:text-[56px] lg:text-[64px]"
            >
              Despre meșter
            </h2>

            <div className="about-paragraph mt-10 space-y-6 text-[17px] leading-[1.8] text-[#2C2420] sm:text-[18px]">
              <p>
                Bagaian Cristian lucrează lemnul și piatra de peste trei decenii în inima Transilvaniei. A
                învățat meserie de la meșteri bătrâni, acolo unde scula se potrivea cu mâna și măsura se
                lua cu ochiul, nu cu laserul.
              </p>
              <p>
                De la mobilier fin la structuri de grădină, de la prispe la acoperișuri, fiecare piesă
                poartă amprenta mâinilor sale și respectul pentru materialul brut. Nu face lucruri automate
                — face lucruri trainice.
              </p>
            </div>

            <div className="about-paragraph mt-10 flex flex-wrap gap-12">
              <div>
                <div className="font-display text-3xl text-[#6B4226]">30+</div>
                <div className="mt-1 font-measure text-[11px] uppercase tracking-[2px] text-[#A0522D]">
                  Ani de experiență
                </div>
              </div>
              <div>
                <div className="font-display text-3xl text-[#6B4226]">200+</div>
                <div className="mt-1 font-measure text-[11px] uppercase tracking-[2px] text-[#A0522D]">
                  Proiecte livrate
                </div>
              </div>
              <div>
                <div className="font-display text-3xl text-[#6B4226]">100%</div>
                <div className="mt-1 font-measure text-[11px] uppercase tracking-[2px] text-[#A0522D]">
                  Lucrat manual
                </div>
              </div>
            </div>

            <div className="about-paragraph mt-10 border-l-4 border-[#D4A574] pl-6">
              <p className="font-display text-2xl italic leading-[1.5] text-[#3D5A3D]">
                „Fiecare bucată de lemn are o poveste. Eu doar o scot la lumină.”
              </p>
              <p className="mt-3 font-display text-lg text-[#A0522D]">— Cristian</p>
            </div>
          </div>

          {/* Right: workshop image area */}
          <div ref={pinRef} className="relative lg:col-span-2">
            <div className="sticky top-28">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-[#D4A574]/25 shadow-[0_20px_50px_rgba(107,66,38,0.1)]">
                <div className="placeholder-grain absolute inset-0" aria-hidden="true" />
                {/* TODO: Replace src with /images/workshop.jpg */}
                <img
                  src="/images/workshop-placeholder.svg"
                  alt="Atelierul lui Bagaian Cristian"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 text-center font-measure text-[10px] uppercase tracking-[3px] text-[#2C2420]/40">
                La lucru în atelier · satul din Transilvania
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
