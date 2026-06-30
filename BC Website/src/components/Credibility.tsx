import { AvatarCircles } from "@/registry/magicui/avatar-circles";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const avatars = [
  {
    imageUrl: "https://avatars.githubusercontent.com/u/16860528",
    profileUrl: "https://github.com/dillionverma",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/20110627",
    profileUrl: "https://github.com/tomonarifeehan",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/106103625",
    profileUrl: "https://github.com/BankkRoll",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/59228569",
    profileUrl: "https://github.com/safethecode",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/59442788",
    profileUrl: "https://github.com/sanjay-mali",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/89768406",
    profileUrl: "https://github.com/itsarghyadas",
  },
];

const cities = [
  "Cluj-Napoca",
  "Brașov",
  "Sibiu",
  "Târgu Mureș",
  "Alba Iulia",
  "Bistrița",
  "Sfântu Gheorghe",
  "București",
];

export default function Credibility() {
  const [cityIndex, setCityIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = window.setInterval(() => {
      setCityIndex((current) => (current + 1) % cities.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  return (
    <section
      id="credibilitate"
      className="relative overflow-hidden bg-[#6B4226] px-6 py-24 text-[#F5F0E8] sm:px-10 lg:px-16 xl:px-24"
      aria-labelledby="credibility-title"
    >
      <div className="dark-wood-grain absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="font-measure text-[11px] uppercase tracking-[4px] text-[#D4A574]">
            Credibilitate
          </p>
          <h2
            id="credibility-title"
            className="mt-4 max-w-xl font-display text-[40px] leading-[1.08] text-[#F5F0E8] sm:text-[52px] lg:text-[60px]"
          >
            Lucrări care ajung mai departe prin recomandare.
          </h2>
          <p className="mt-6 max-w-xl text-[16px] leading-[1.8] text-[#F5F0E8]/72">
            În meseria asta, încrederea se câștigă în timp: prin lucrări drepte, termene respectate și
            oameni care te cheamă din nou când mai au ceva de făcut.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <AvatarCircles numPeople={99} avatarUrls={avatars} />
            <div>
              <div className="font-measure text-[11px] uppercase tracking-[2px] text-[#D4A574]">
                99+ recomandări
              </div>
              <p className="mt-1 text-sm text-[#F5F0E8]/62">
                Clienți, familii și proiecte transmise mai departe.
              </p>
            </div>
          </div>
        </div>

        <div className="border-y border-[#F5F0E8]/14 py-10 lg:border-l lg:border-y-0 lg:py-4 lg:pl-14">
          <p className="font-measure text-[11px] uppercase tracking-[3px] text-[#D4A574]">
            Arie de lucru
          </p>
          <div className="mt-5 font-display text-[34px] leading-[1.18] text-[#F5F0E8] sm:text-[48px] lg:text-[58px]">
            Lucrând în orașe ca{" "}
            <span className="relative inline-block min-w-[10.5ch] text-[#D4A574]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={cities[cityIndex]}
                  className="inline-block"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -18, filter: "blur(8px)" }}
                  transition={{ duration: 0.42, ease: "easeOut" }}
                >
                  {cities[cityIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
          <p className="mt-6 max-w-lg text-[15px] leading-[1.8] text-[#F5F0E8]/68">
            Cristian preia lucrări în orașe mari din Transilvania și în București, păstrând același mod
            simplu de lucru: discuție clară, măsurători bune, material ales corect și execuție curată.
          </p>

          <div className="mt-10 grid gap-5 border-t border-[#F5F0E8]/14 pt-8 sm:grid-cols-3">
            {[
              ["01", "Măsurători clare"],
              ["02", "Material explicat"],
              ["03", "Execuție asumată"],
            ].map(([number, label]) => (
              <div key={number}>
                <div className="font-display text-3xl text-[#D4A574]/55">{number}</div>
                <div className="mt-2 font-measure text-[10px] uppercase tracking-[2px] text-[#F5F0E8]/72">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}