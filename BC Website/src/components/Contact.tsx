import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const WHATSAPP_LINK = "https://wa.me/40726769313";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-5 w-5">
      <path
        d="M16 3.8A12.1 12.1 0 0 0 5.5 22l-1.3 5.1 5.2-1.3A12.1 12.1 0 1 0 16 3.8Z"
        fill="currentColor"
      />
      <path
        d="M22.5 18.7c-.3-.2-2-1-2.3-1.1-.3-.1-.6-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.6-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8 0 1.6 1.2 3.2 1.4 3.4.2.2 2.4 3.7 5.9 5.1.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.2 0-.4-.1-.8-.3Z"
        fill="#fff"
      />
    </svg>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const whatsappMessage = [
      "Bună, Cristian.",
      name ? `Mă numesc ${name}.` : "",
      email ? `Email: ${email}.` : "",
      message || "Aș vrea să discutăm despre o lucrare.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(whatsappMessage)}`, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F5F0E8] px-6 py-28 sm:px-10 lg:px-16 xl:px-24"
      aria-labelledby="contact-title"
    >
      <div className="wood-grain-overlay absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.p
          className="font-measure text-[11px] uppercase tracking-[4px] text-[#A0522D]"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Contact
        </motion.p>

        <div className="mt-4 grid gap-16 lg:grid-cols-5 lg:gap-20">
          {/* Left: text & info */}
          <div className="lg:col-span-2">
            <h2
              id="contact-title"
              className="font-display text-[40px] leading-[1.1] text-[#6B4226] sm:text-[52px] lg:text-[60px]"
            >
              Hai să vorbim
            </h2>
            <p className="mt-5 max-w-md text-[17px] leading-[1.8] text-[#2C2420]/80">
              Ai un proiect în minte? O mobilă de care ai nevoie? Un foișor pe care-l visezi de mult?
              Scrie-mi pe WhatsApp sau trimite-mi un mesaj și vorbim.
            </p>

            {/* WhatsApp CTA */}
            <motion.a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-[4px] bg-[#25D366] px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_8px_22px_rgba(37,211,102,0.2)] transition-all hover:bg-[#2ECC71]"
              whileHover={{ scale: 1.02, boxShadow: "0 12px 34px rgba(37,211,102,0.32)" }}
              whileTap={{ scale: 0.99 }}
            >
              <WhatsAppIcon />
              Scrie pe WhatsApp
            </motion.a>

            {/* Phone */}
            <a
              href="tel:+40726769313"
              className="mt-4 block font-measure text-[15px] tracking-[1px] text-[#6B4226] transition-colors hover:text-[#A0522D]"
            >
              +40 726 769 313
            </a>

            {/* Location */}
            <div className="mt-10 border-t border-[#6B4226]/10 pt-8">
              <div className="font-measure text-[10px] uppercase tracking-[3px] text-[#A0522D]">Locație</div>
              <p className="mt-2 text-[15px] text-[#2C2420]/70">
                Transilvania, România
                <br />
                <span className="text-[13px]">Disponibil pentru lucrări în toată țara</span>
              </p>
            </div>

            {/* Hours */}
            <div className="mt-6 border-t border-[#6B4226]/10 pt-8">
              <div className="font-measure text-[10px] uppercase tracking-[3px] text-[#A0522D]">
                Program
              </div>
              <p className="mt-2 text-[15px] text-[#2C2420]/70">
                Luni–Vineri: 08:00 – 18:00
                <br />
                Sâmbătă: 09:00 – 14:00
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <div className="rounded-[4px] border border-[#6B4226]/10 bg-white/60 p-8 shadow-[0_4px_24px_rgba(107,66,38,0.06)] backdrop-blur-sm sm:p-10">
              <h3 className="font-display text-2xl text-[#6B4226]">Trimite un mesaj</h3>
              <p className="mt-2 text-[14px] text-[#2C2420]/60">
                Completează formularul și mesajul tău va fi trimis direct pe WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 grid gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block font-measure text-[11px] uppercase tracking-[2px] text-[#6B4226]">
                    Nume
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      className="mt-2 w-full border-0 border-b border-[#6B4226]/25 bg-transparent px-0 py-3 font-sans text-[15px] normal-case tracking-normal text-[#2C2420] outline-none transition-colors placeholder:text-[#2C2420]/30 focus:border-[#A0522D]"
                      placeholder="Numele tău"
                    />
                  </label>
                  <label className="block font-measure text-[11px] uppercase tracking-[2px] text-[#6B4226]">
                    Email
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="mt-2 w-full border-0 border-b border-[#6B4226]/25 bg-transparent px-0 py-3 font-sans text-[15px] normal-case tracking-normal text-[#2C2420] outline-none transition-colors placeholder:text-[#2C2420]/30 focus:border-[#A0522D]"
                      placeholder="email@example.com"
                    />
                  </label>
                </div>

                <label className="block font-measure text-[11px] uppercase tracking-[2px] text-[#6B4226]">
                  Telefon
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="mt-2 w-full border-0 border-b border-[#6B4226]/25 bg-transparent px-0 py-3 font-sans text-[15px] normal-case tracking-normal text-[#2C2420] outline-none transition-colors placeholder:text-[#2C2420]/30 focus:border-[#A0522D]"
                    placeholder="07xx xxx xxx"
                  />
                </label>

                <label className="block font-measure text-[11px] uppercase tracking-[2px] text-[#6B4226]">
                  Mesaj
                  <textarea
                    name="message"
                    rows={4}
                    className="mt-2 w-full resize-none border-0 border-b border-[#6B4226]/25 bg-transparent px-0 py-3 font-sans text-[15px] normal-case tracking-normal text-[#2C2420] outline-none transition-colors placeholder:text-[#2C2420]/30 focus:border-[#A0522D]"
                    placeholder="Spune-mi despre lucrarea pe care o ai în minte"
                  />
                </label>

                <div className="flex items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="rounded-[4px] bg-[#6B4226] px-8 py-3.5 font-measure text-[12px] uppercase tracking-[2px] text-[#F5F0E8] shadow-[0_4px_14px_rgba(107,66,38,0.15)] transition-all hover:bg-[#A0522D] hover:shadow-[0_6px_20px_rgba(107,66,38,0.2)]"
                  >
                    Trimite mesajul
                  </button>
                  {submitted ? (
                    <span className="font-measure text-xs uppercase tracking-[1px] text-[#3D5A3D]">
                      ✓ Mesaj pregătit în WhatsApp
                    </span>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
