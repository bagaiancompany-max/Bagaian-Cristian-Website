export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2C2420] px-6 py-16 text-[#F5F0E8]/60 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="font-display text-2xl text-[#F5F0E8]/85">Bagaian Cristian</div>
          <p className="mt-3 text-[13px] leading-relaxed text-[#F5F0E8]/45">
            Tâmplar și constructor din Transilvania. Peste 30 de ani de meșteșug — din lemn și piatră,
            pentru viață.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-measure text-[10px] uppercase tracking-[3px] text-[#D4A574]/80">Navigare</h4>
          <nav className="mt-5 flex flex-col gap-3">
            {[
              { href: "#acasa", label: "Acasă" },
              { href: "#despre", label: "Despre" },
              { href: "#servicii", label: "Servicii" },
              { href: "#lucrari", label: "Lucrări" },
              { href: "#contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-[13px] text-[#F5F0E8]/50 transition-colors hover:text-[#F5F0E8]/80"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-measure text-[10px] uppercase tracking-[3px] text-[#D4A574]/80">Contact</h4>
          <div className="mt-5 flex flex-col gap-3 text-[13px] text-[#F5F0E8]/50">
            <a
              href="tel:+40726769313"
              className="transition-colors hover:text-[#F5F0E8]/80"
            >
              +40 726 769 313
            </a>
            <a
              href="https://wa.me/40726769313"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#F5F0E8]/80"
            >
              WhatsApp
            </a>
            <span>Transilvania, România</span>
          </div>
        </div>

        {/* Social placeholder */}
        <div>
          <h4 className="font-measure text-[10px] uppercase tracking-[3px] text-[#D4A574]/80">Social</h4>
          <div className="mt-5 flex gap-4">
            {/* TODO: Replace with actual social icon links when available. */}
            <span className="h-8 w-8 rounded-full border border-[#F5F0E8]/20 transition-colors hover:border-[#D4A574]/50" />
            <span className="h-8 w-8 rounded-full border border-[#F5F0E8]/20 transition-colors hover:border-[#D4A574]/50" />
            <span className="h-8 w-8 rounded-full border border-[#F5F0E8]/20 transition-colors hover:border-[#D4A574]/50" />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mt-14 max-w-7xl border-t border-[#F5F0E8]/10 pt-6 text-center text-[12px] text-[#F5F0E8]/35">
        &copy; {year} Bagaian Cristian. Toate drepturile rezervate.
      </div>
    </footer>
  );
}
