import { useState, useEffect, MouseEvent } from "react";
import { Link, Github, Linkedin, Instagram, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background frosted glass change
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll progress computation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Journey", href: "#journey" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Red Scroll Progress Bar (Topmost) */}
      <div className="scroll-progress-container">
        <div 
          className="scroll-progress-bar" 
          style={{ width: `${scrollProgress}%` }} 
          id="scroll-progress"
        />
      </div>

      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 ${
          isScrolled
            ? "bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/5 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="text-2xl md:text-3xl font-extrabold font-mono tracking-tighter text-white hover:text-ferrari transition-all group flex items-center gap-1 select-none"
          >
            <span className="text-ferrari drop-shadow-[0_0_10px_#E8002D] group-hover:scale-110 transition-all">.</span>
            RP
          </a>

          {/* Desktop Central Navigation Links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10 font-medium">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-stone-300 hover:text-ferrari font-sans hover:drop-shadow-[0_0_8px_rgba(232,0,45,0.4)] text-[15px] tracking-wider transition-all relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-ferrari after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right Action Icons & Let's Connect CTA */}
          <div className="hidden md:flex items-center gap-5">
            <div className="flex items-center gap-4 border-r border-white/10 pr-5 text-stone-400">
              <a
                href="https://www.linkedin.com/in/promoth-r-62b532259?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                target="_blank"
                rel="noreferrer"
                className="hover:text-ferrari transition-all hover:scale-110"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={19} />
              </a>
              <a
                href="https://github.com/promoth23"
                target="_blank"
                rel="noreferrer"
                className="hover:text-ferrari transition-all hover:scale-110"
                aria-label="GitHub Profile"
              >
                <Github size={19} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-ferrari transition-all hover:scale-110"
                aria-label="Instagram Profile"
              >
                <Instagram size={19} />
              </a>
            </div>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="relative px-5 py-2 font-mono text-sm tracking-widest uppercase border border-ferrari text-white overflow-hidden transition-all duration-300 hover:text-[#0A0A0A] hover:bg-ferrari hover:shadow-[0_0_15px_#E8002D] rounded-sm group"
            >
              <span className="relative z-10">Let's Connect</span>
            </a>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white hover:text-ferrari transition-all p-1"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Full-Screen Slide-Down Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 bg-[#0A0A0A] z-[999] md:hidden transform transition-all duration-500 ease-in-out flex flex-col justify-center px-8 ${
          isMobileMenuOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 digital-grid opacity-10 pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-ferrari/10 blur-[100px] pointer-events-none" />

        <div className="flex flex-col gap-6 text-center">
          {navItems.map((item, i) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              style={{ transitionDelay: `${i * 50}ms` }}
              className={`text-2xl font-bold uppercase tracking-widest text-stone-200 hover:text-ferrari transition-all transition-transform duration-300 ${
                isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Social Connection Row at bottom of slide-down */}
        <div className="mt-16 flex flex-col items-center gap-6 border-t border-white/5 pt-8">
          <div className="flex gap-6 text-stone-400">
            <a href="https://www.linkedin.com/in/promoth-r-62b532259?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noreferrer" className="hover:text-ferrari">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/promoth23" target="_blank" rel="noreferrer" className="hover:text-ferrari">
              <Github size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-ferrari" size={24}>
              <Instagram size={24} />
            </a>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="w-full max-w-xs text-center border border-ferrari text-white py-3 font-mono text-sm tracking-widest uppercase hover:bg-ferrari hover:text-[#0A0A0A] transition-all rounded"
          >
            Let's Connect
          </a>
        </div>
      </div>
    </>
  );
}
