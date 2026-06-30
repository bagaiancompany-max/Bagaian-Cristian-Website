import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQueries";

const stats = [
  { number: "30+", label: "Ani de experiență", sub: "În meșteșugul lemnului și pietrei" },
  { number: "200+", label: "Proiecte finalizate", sub: "De la mobilier fin la structuri întregi" },
  { number: "100%", label: "Lemn masiv", sub: "Fără furnir, fără compromisuri" },
  { number: "Transilvania", label: "Meșter local", sub: "Din sat, pentru comunitate" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".stat-item",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
          },
        },
      );
    }, section);

    return () => context.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-[#6B4226]/8 bg-[#F5F0E8] px-6 py-16 sm:px-10 lg:px-16"
    >
      <div className="wood-grain-overlay absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-4">
        {stats.map((stat) => (
          <div className="stat-item text-center" key={stat.label}>
            <div className="font-display text-[44px] leading-none text-[#6B4226] sm:text-[52px]">
              {stat.number}
            </div>
            <div className="mt-3 font-measure text-[11px] uppercase tracking-[2px] text-[#A0522D]">
              {stat.label}
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-[#2C2420]/60">{stat.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
