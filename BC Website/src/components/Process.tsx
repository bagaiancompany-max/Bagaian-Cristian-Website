import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "../lib/gsap";

const steps = [
  {
    number: "01",
    title: "Lemn brut",
    description:
      "Materialul este selectat personal — după fibră, vârstă, uscăciune și felul în care va trăi în casa sau grădina ta. Fiecare esență are un destin: stejarul pentru structură, nucul pentru frumusețe, fagul pentru rezistență.",
    icon: "log",
  },
  {
    number: "02",
    title: "Mâini meșterite",
    description:
      "Fiecare tăietură, îmbinare și finisaj se face cu măsură și răbdare. Nu folosesc linii de producție. Folosesc unealta potrivită, ochiul format în treizeci de ani și respectul pentru lucrul bine așezat.",
    icon: "hands",
  },
  {
    number: "03",
    title: "Pentru o viață",
    description:
      "Piesa ajunge la locul ei și rămâne acolo generații. Nu fac mobile care se aruncă. Fac lucruri care îmbătrânesc frumos, care prind povești și care, peste ani, vor fi tot acolo — utile, calde, trainice.",
    icon: "finished",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldReduceMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".process-line-step",
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          duration: 0.9,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            end: "center 20%",
            scrub: 0.5,
          },
        },
      );

      gsap.fromTo(
        ".process-card",
        { autoAlpha: 0, x: -24 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.3,
          scrollTrigger: {
            trigger: section,
            start: "top 56%",
          },
        },
      );
    }, section);

    return () => context.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="proces"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F0E8] px-6 py-28 sm:px-10 lg:px-16 xl:px-24"
      aria-labelledby="process-title"
    >
      <div className="wood-grain-overlay absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.p
          className="font-measure text-[11px] uppercase tracking-[4px] text-[#A0522D]"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Cum lucrez
        </motion.p>

        <div className="mt-3 sm:w-3/4">
          <h2
            id="process-title"
            className="font-display text-[40px] leading-[1.1] text-[#6B4226] sm:text-[52px] lg:text-[60px]"
          >
            Din material brut în lucru trainic
          </h2>
        </div>

        <div className="relative mt-20">
          {/* Vertical timeline line */}
          <div className="absolute left-[18px] top-0 h-full w-px bg-[#D4A574]/30 md:left-1/2 md:-translate-x-px" aria-hidden="true" />
          <div className="process-line-step absolute left-[18px] top-0 w-px origin-top bg-[#6B4226] md:left-1/2 md:-translate-x-px" aria-hidden="true" />

          {steps.map((step, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                className="process-card relative mb-20 flex flex-col items-start last:mb-0 md:flex-row md:items-center"
                key={step.number}
              >
                {/* Timeline dot */}
                <div className="absolute left-[10px] z-10 h-[18px] w-[18px] rounded-full border-2 border-[#6B4226] bg-[#F5F0E8] md:left-1/2 md:-translate-x-1/2" />

                {/* Content */}
                <div
                  className={cn(
                    "ml-14 md:ml-0 md:w-[calc(50%-32px)]",
                    isLeft ? "md:pr-12 md:text-right" : "md:pl-12",
                  )}
                >
                  <div
                    className={cn(
                      "rounded-[4px] border border-[#6B4226]/8 bg-white/50 p-6 shadow-[0_4px_20px_rgba(107,66,38,0.06)] backdrop-blur-sm transition-all duration-300 hover:shadow-[0_8px_32px_rgba(107,66,38,0.1)]",
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn("shrink-0 text-[#D4A574]", !isLeft && "md:order-2")}>
                        <ProcessIcon type={step.icon} />
                      </div>
                      <div className={cn(!isLeft && "md:order-1 md:text-right")}>
                        <div className="font-display text-[44px] leading-none text-[#6B4226]/15">
                          {step.number}
                        </div>
                        <h3 className="mt-1 font-display text-2xl text-[#6B4226]">{step.title}</h3>
                        <p className="mt-3 text-[14px] leading-[1.8] text-[#2C2420]/75">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacer for the other side on desktop */}
                <div className="hidden md:block md:w-[calc(50%-32px)]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessIcon({ type }: { type: string }) {
  if (type === "hands") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-10 w-10">
        <path d="M15 32c3-5 4-10 4-19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 34V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M31 32c-2-6-2-12-1-18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M11 28c5 10 20 12 27 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M34 13l7 7-16 16-8 2 2-8 15-17Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "finished") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-10 w-10">
        <path d="M8 21h32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 21v15M36 21v15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 28h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M15 16l9-7 9 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 36h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="h-10 w-10">
      <path d="M10 18h24a8 8 0 0 1 0 16H10a8 8 0 0 1 0-16Z" stroke="currentColor" strokeWidth="2" />
      <path d="M34 18a8 8 0 0 0 0 16" stroke="currentColor" strokeWidth="2" />
      <path d="M34 23a3 3 0 0 1 0 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M11 23h14M11 29h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
