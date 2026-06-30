import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FlowingMenu from "./FlowingMenu";
import { cn } from "../utils/cn";

const links = [
  { href: "#acasa", label: "Acasă" },
  { href: "#despre", label: "Despre" },
  { href: "#servicii", label: "Servicii" },
  { href: "#lucrari", label: "Lucrări" },
  { href: "#contact", label: "Contact" },
];

const flowingItems = [
  {
    link: "#acasa",
    text: "Acasă",
    image: "/images/cristian-placeholder.svg",
  },
  {
    link: "#despre",
    text: "Despre meșter",
    image: "/images/workshop-placeholder.svg",
  },
  {
    link: "#servicii",
    text: "Servicii",
    image: "/images/gallery/item-1.jpg",
  },
  {
    link: "#lucrari",
    text: "Lucrări",
    image: "/images/gallery/item-2.jpg",
  },
  {
    link: "#proces",
    text: "Proces de lucru",
    image: "/images/gallery/item-5.jpg",
  },
  {
    link: "#credibilitate",
    text: "Credibilitate",
    image: "/images/gallery/item-6.jpg",
  },
  {
    link: "#contact",
    text: "Contact",
    image: "/images/gallery/item-4.jpg",
  },
];

function handleNavLinkClick(href: string) {
  const target = document.querySelector(href);
  if (target) target.scrollIntoView({ behavior: "smooth" });
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenuAndScroll = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => handleNavLinkClick(href), 120);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-all duration-500",
          scrolled
            ? "bg-[#F5F0E8]/92 shadow-[0_1px_0_rgba(107,66,38,0.08)] backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          {/* Left: Menu trigger + small brand */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              aria-label={menuOpen ? "Închide meniul" : "Deschide meniul"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="group flex items-center gap-3 text-[#6B4226] transition-colors hover:text-[#A0522D]"
            >
              <span className="relative flex h-5 w-7 flex-col justify-between">
                <span className="block h-px w-full bg-current transition-all group-hover:w-[70%]" />
                <span className="block h-px w-full bg-current transition-all group-hover:w-full" />
                <span className="block h-px w-[82%] bg-current transition-all group-hover:w-[60%]" />
              </span>
              <span className="font-measure text-[11px] uppercase tracking-[2px]">Meniu</span>
            </button>

            <a
              href="#acasa"
              onClick={(e) => {
                e.preventDefault();
                handleNavLinkClick("#acasa");
              }}
              className="hidden font-display text-lg tracking-tight text-[#6B4226] sm:block"
            >
              <span className="text-[#A0522D]">B</span>agaian
            </a>
          </div>

          {/* Right: quick links (desktop) */}
          <div className="hidden items-center gap-7 md:flex">
            {links
              .filter((l) => l.href !== "#acasa")
              .slice(0, 3)
              .map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick(link.href);
                  }}
                  className="relative font-measure text-[11px] uppercase tracking-[2px] text-[#6B4226]/75 transition-colors hover:text-[#6B4226] after:absolute after:-bottom-1 after:left-1/2 after:h-px after:w-0 after:bg-[#A0522D] after:transition-all after:duration-300 hover:after:left-0 hover:after:w-full"
                >
                  {link.label}
                </a>
              ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavLinkClick("#contact");
              }}
              className="rounded-[4px] border border-[#6B4226] bg-[#6B4226] px-5 py-[11px] font-measure text-[11px] uppercase tracking-[2px] text-[#F5F0E8] transition-all hover:bg-[#A0522D] hover:border-[#A0522D]"
            >
              Cere ofertă
            </a>
          </div>

          {/* Mobile CTA only */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavLinkClick("#contact");
            }}
            className="md:hidden rounded-[4px] border border-[#6B4226] px-4 py-2 font-measure text-[10px] uppercase tracking-[2px] text-[#6B4226] transition-colors hover:bg-[#6B4226] hover:text-[#F5F0E8]"
          >
            Contact
          </a>
        </nav>
      </header>

      {/* FlowingMenu overlay, opens from left */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[70] bg-[#2C2420]/55 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Left panel */}
            <motion.aside
              className="fixed inset-y-0 left-0 z-[71] flex w-full max-w-[820px] flex-col border-r border-[#6B4226]/10 bg-[#F5F0E8] shadow-[18px_0_60px_rgba(0,0,0,0.18)]"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigație principală"
            >
              {/* Top bar */}
              <div className="flex items-center justify-between border-b border-[#6B4226]/10 px-6 py-5 sm:px-8">
                <div className="font-display text-[20px] text-[#6B4226]">
                  Bagaian <span className="text-[#A0522D]">Cristian</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 font-measure text-[11px] uppercase tracking-[2px] text-[#6B4226]/75 transition-colors hover:text-[#A0522D]"
                >
                  Închide
                  <span className="text-xl leading-none">×</span>
                </button>
              </div>

              {/* FlowingMenu */}
              <div className="relative h-[66vh] min-h-[430px] flex-1">
                <FlowingMenu
                  items={flowingItems}
                  speed={18}
                  textColor="#6B4226"
                  bgColor="#F5F0E8"
                  marqueeBgColor="#D4A574"
                  marqueeTextColor="#2C2420"
                  borderColor="rgba(107,66,38,0.15)"
                  {...({ onItemClick: (href: string) => closeMenuAndScroll(href) } as any)}
                />
              </div>

              {/* Footer actions */}
              <div className="border-t border-[#6B4226]/10 px-6 py-6 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-measure text-[10px] uppercase tracking-[3px] text-[#A0522D]">
                      Contact rapid
                    </div>
                    <a
                      href="tel:+40726769313"
                      className="mt-1 block font-measure text-[14px] text-[#6B4226] transition-colors hover:text-[#A0522D]"
                    >
                      +40 726 769 313
                    </a>
                  </div>
                  <a
                    href="https://wa.me/40726769313"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-[4px] bg-[#25D366] px-5 py-3 text-sm font-medium text-white transition-all hover:bg-[#2ECC71]"
                    onClick={() => setMenuOpen(false)}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
