"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Twitter/X", href: "https://twitter.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
  ];

  return (
    <footer className="border-t border-white/[0.05] py-16 relative overflow-hidden bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Logo & Branding */}
          <div className="flex flex-col items-center md:items-start gap-4">
             <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent-light p-[1px]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <span className="text-[10px] font-bold text-accent font-mono tracking-tighter">NA</span>
              </div>
            </div>
            <p className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-[0.3em]">
              High Integrity Engineering
            </p>
          </div>

          {/* Social Links */}
          <nav className="flex flex-wrap justify-center items-center gap-8">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] hover:text-accent transition-all duration-300"
              >
                {s.label}
              </a>
            ))}
          </nav>

          {/* Infrastructure */}
          <div className="text-center md:text-right">
             <p className="text-[10px] font-mono text-[var(--text-muted)] tracking-widest uppercase mb-2">
              V—2026.05.23
            </p>
            <p className="text-[10px] font-mono text-white/40 tracking-wider">
              © {year} ALL PERFORMANCE RIGHTS RESERVED
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
