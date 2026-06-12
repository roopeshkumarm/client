import { useState, useEffect, MouseEvent } from "react";
import { Linkedin, Github, Instagram, ArrowUp } from "lucide-react";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = 2026;

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-16 relative">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0A0A0A] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center flex flex-col items-center">
        
        {/* Logo and Tagline */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="text-3xl font-extrabold font-mono tracking-tighter text-white hover:text-ferrari transition-all group flex items-center justify-center gap-1 mb-6 select-none"
        >
          <span className="text-ferrari drop-shadow-[0_0_10px_#E8002D] group-hover:scale-110 transition-all">.</span>
          RP
        </a>

        {/* Dynamic twins F1 taglines */}
        <p className="text-sm font-mono text-stone-400 tracking-wider mb-2">
          Built with passion. Deployed with precision.
        </p>
        <p className="text-xs sm:text-sm text-stone-550 italic font-mono mb-8">
          Your vision, architected for the future.
        </p>

        {/* Footer Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-8 text-sm font-medium">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="text-stone-400 hover:text-ferrari transition-colors font-sans uppercase tracking-wider"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, "#about")}
            className="text-stone-400 hover:text-ferrari transition-colors font-sans uppercase tracking-wider"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={(e) => handleNavClick(e, "#skills")}
            className="text-stone-400 hover:text-ferrari transition-colors font-sans uppercase tracking-wider"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={(e) => handleNavClick(e, "#projects")}
            className="text-stone-400 hover:text-ferrari transition-colors font-sans uppercase tracking-wider"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="text-stone-400 hover:text-ferrari transition-colors font-sans uppercase tracking-wider"
          >
            Contact
          </a>
        </nav>

        {/* Social Connection Row */}
        <div className="flex items-center gap-6 mb-8 text-stone-400">
          <a
            href="https://www.linkedin.com/in/promoth-r-62b532259?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
            target="_blank"
            rel="noreferrer"
            className="hover:text-ferrari hover:scale-110 transition-all border border-white/5 bg-[#0B0B0B] p-2.5 rounded-sm"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://github.com/promoth23"
            target="_blank"
            rel="noreferrer"
            className="hover:text-ferrari hover:scale-110 transition-all border border-white/5 bg-[#0B0B0B] p-2.5 rounded-sm"
            aria-label="GitHub Profile"
          >
            <Github size={20} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-ferrari hover:scale-110 transition-all border border-white/5 bg-[#0B0B0B] p-2.5 rounded-sm"
            aria-label="Instagram Profile"
          >
            <Instagram size={20} />
          </a>
        </div>

        {/* Divider thin line */}
        <div className="w-full max-w-sm h-[1px] bg-white/5 mb-8" />

        {/* copyright */}
        <p className="text-xs text-stone-500 font-mono">
          ©️ {currentYear} Promoth R. All rights reserved.
        </p>

      </div>

      {/* Floating Back To Top button */}
      <button
        onClick={handleScrollTop}
        className={`fixed bottom-6 right-6 z-[950] bg-ferrari hover:bg-red-700 text-white w-12 h-12 rounded-full flex items-center justify-center border-2 border-white/5 hover:border-white shadow-[0_0_15px_rgba(232,0,45,0.45)] hover:shadow-[0_0_25px_rgba(232,0,45,0.7)] hover:-translate-y-1 transition-all duration-300 pointer-events-auto cursor-pointer ${
          showScrollTop ? "opacity-100 scale-100" : "opacity-0 scale-50 pointer-events-none"
        }`}
        aria-label="Scroll Back To Top"
      >
        <ArrowUp size={22} className="animate-pulse" />
      </button>

    </footer>
  );
}
