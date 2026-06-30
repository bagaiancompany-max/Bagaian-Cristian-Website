import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "../lib/gsap";

const services = [
  {
    icon: "woodwork",
    title: "Tâmplărie fină",
    description:
      "Mobilier la comandă — dulapuri, biblioteci, mese, scaune, uși și ferestre din lemn masiv. Fiecare piesă este tăiată, îmbinată și finisată manual, respectând tradiția și cerințele casei tale.",
    detail: "Stejar · Fag · Nuc · Cireș · Paltin",
  },
  {
    icon: "construction",
    title: "Construcții din lemn",
    description:
      "Foișoare, pergole, pridvoare, acoperișuri și structuri de grădină. Lucrăm atât în lemn masiv cât și în piatră naturală, pentru construcții care durează generații și îmbătrânesc frumos.",
    detail: "Lemn masiv · Piatră · Îmbinări tradiționale",
  },
  {
    icon: "restoration",
    title: "Restaurare și reparații",
    description:
      "Readucem la viață mobilă veche, uși istorice, ferestre cu geam termopan în rame de lemn, și structuri de lemn degradate de timp. Păstrăm caracterul original și înlocuim doar ce trebuie.",
    detail: " Mobilă veche · Structuri istorice · Finisaje naturale",
  },
];

function ServiceIcon({ type, className }: { type: string; className?: string }) {
  if (type === "construction") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
        <path d="M8 24h8l4-8 4 8h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 24v14h24V24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 30h8v8h-8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 10v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M18 16l6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "restoration") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
        <path d="M36 16c0-7-5-10-12-10S12 16 12 22v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8 32h8v10H8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M32 32h8v10h-8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M16 24h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M22 18l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path d="M10 38V14l14-6 14 6v24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 26h28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 14l-6 4v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 14l6 4v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 38h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldReduceMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".service-card",
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
          },
        },
      );
    }, section);

    return () => context.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="servicii"
      ref={sectionRef}
      className="relative bg-[#6B4226] px-6 py-28 text-[#F5F0E8] sm:px-10 lg:px-16 xl:px-24"
      aria-labelledby="services-title"
    >
      <div className="dark-wood-grain absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.p
          className="font-measure text-[11px] uppercase tracking-[4px] text-[#D4A574]"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Ce ofer
        </motion.p>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="services-title"
            className="font-display text-[40px] leading-[1.1] sm:text-[52px] lg:text-[60px]"
          >
            Servicii
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-[#F5F0E8]/70">
            De la un dulap simplu la o casă de lemn întreagă — fiecare lucrare e gândită să reziste și să
            îmbătrânească frumos.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div
              className="service-card group relative rounded-[4px] border border-[#F5F0E8]/12 bg-[#F5F0E8]/[0.03] p-8 transition-all duration-300 hover:border-[#D4A574]/30 hover:bg-[#F5F0E8]/[0.06] hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)]"
              key={service.title}
            >
              <ServiceIcon
                type={service.icon}
                className="mb-6 h-10 w-10 text-[#D4A574] transition-transform duration-300 group-hover:scale-105"
              />
              <h3 className="font-display text-2xl transition-colors duration-300 group-hover:text-[#D4A574]">
                {service.title}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.8] text-[#F5F0E8]/70">{service.description}</p>
              <div className="mt-6 border-t border-[#F5F0E8]/10 pt-4 font-measure text-[10px] uppercase tracking-[2px] text-[#D4A574]/60">
                {service.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
