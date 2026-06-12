import { useEffect, useState } from "react";
import { ArrowRight, Download, CheckCircle2, ChevronDown } from "lucide-react";
import F1CarSVG from "./F1CarSVG";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const roles = [
    "Full Stack Developer",
    "React.js Developer",
    "Spring Boot Developer",
    "AWS Solution Architect"
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIndex];

    const tick = () => {
      if (!isDeleting) {
        // Typing mode
        const nextText = currentFullText.substring(0, typedText.length + 1);
        setTypedText(nextText);

        if (nextText === currentFullText) {
          // Pause at peak
          setIsDeleting(false);
          setTypingSpeed(1800); // Wait before backspacing
          setIsDeleting(true);
        } else {
          setTypingSpeed(100 + Math.random() * 50); // Steady type speed
        }
      } else {
        // Backspacing mode
        if (typedText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(300); // Short pause before typing next
        } else {
          setTypedText(currentFullText.substring(0, typedText.length - 1));
          setTypingSpeed(50); // Fast delete speed
        }
      }
    };

    timer = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, typingSpeed]);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden digital-grid"
    >
      {/* Dynamic Red and Purple Ambience */}
      <div className="absolute top-10 right-0 w-[500px] h-[500px] bg-ferrari/10 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-purple-accent/10 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column Content (60%) */}
        <div className="lg:col-span-7 flex flex-col justify-center items-start text-left select-text">
          
          {/* Status Indicators row */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {/* Green pulsing active work pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-550/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono tracking-wider font-semibold uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for work
            </div>

            {/* Premium Ferrari F1 telemetry card badge */}
            <div className="px-3.5 py-1.5 rounded-full bg-stone-900/80 border border-white/5 text-stone-300 text-xs font-mono tracking-widest uppercase">
              GRID POSITION: OUTSTANDING
            </div>
          </div>

          {/* Subheading Badge */}
          <div className="mb-4 inline-block font-mono text-xs uppercase tracking-widest text-[#E8002D] bg-[#E8002D]/10 px-4 py-1.5 rounded-sm border-l-2 border-ferrari self-start">
            Welcome to my Portfolio
          </div>

          {/* Main Headliner Name */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7.5xl font-black tracking-tight text-white mb-4">
            Hi! I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-stone-100 to-stone-300">Promoth R</span>
          </h1>

          {/* Typewriter role segment */}
          <div className="min-h-[48px] md:min-h-[56px] mb-6 flex items-center">
            <p className="text-2xl md:text-3xl font-extrabold text-stone-200">
              A specialized <span className="text-ferrari drop-shadow-[0_0_10px_rgba(232,0,45,0.4)]">{typedText}</span>
              <span className="animate-[pulse_1s_infinite] text-ferrari">_</span>
            </p>
          </div>

          {/* Formatted Bio paragraph */}
          <p className="text-stone-300 text-base md:text-lg leading-relaxed max-w-xl mb-10 font-sans font-light">
            Final-year student and developer at <strong className="text-white font-medium">Hexaware Technologies</strong>, building scalable full-stack applications with React.js, Node.js, Spring Boot, and AWS. Chennai based, globally driven, racing towards excellence.
          </p>

          {/* Functional Call To Action Buttons */}
          <div className="flex flex-wrap gap-4 w-full sm:w-auto">
            <button
              onClick={() => scrollToSection("#projects")}
              className="flex items-center justify-center gap-2 bg-ferrari hover:bg-red-700 text-white px-7 py-3.5 font-bold tracking-wider rounded-sm transition-all shadow-[0_0_15px_rgba(232,0,45,0.5)] hover:shadow-[0_0_25px_rgba(232,0,45,0.7)] hover:-translate-y-0.5 group w-full sm:w-auto cursor-pointer"
            >
              View Projects
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => scrollToSection("#contact")}
              className="flex items-center justify-center gap-2 bg-stone-900 border border-white/20 hover:border-white text-white px-7 py-3.5 font-bold tracking-wider rounded-sm transition-all hover:bg-stone-850 hover:-translate-y-0.5 w-full sm:w-auto cursor-pointer"
            >
              Get in Touch
              <Download size={18} className="text-stone-400" />
            </button>
          </div>

        </div>

        {/* Right Column Content (40%) */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <F1CarSVG />
        </div>

      </div>

      {/* Down Bouncing Pointer */}
      <div 
        onClick={() => scrollToSection("#about")}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer select-none text-stone-500 hover:text-ferrari transition-colors group z-20"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">PULL FOR TELEMETRY</span>
        <ChevronDown size={22} className="animate-bounce text-ferrari drop-shadow-[0_0_5px_#E8002D]" />
      </div>

      {/* Curved SVG Wave Divider at Section base */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px]" fill="#080808">
          <path d="M0,60 C150,110 350,110 500,60 C650,10 850,10 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
}
