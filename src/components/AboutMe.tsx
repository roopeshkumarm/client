import { MapPin, ShieldCheck, Cloud, HeartHandshake, Download } from "lucide-react";

export default function AboutMe() {
  const highlights = [
    {
      icon: <ShieldCheck className="text-ferrari" size={24} />,
      title: "Code Quality",
      description: "Writing robust, secure, and self-documenting code with rigorous adherence to patterns."
    },
    {
      icon: <Cloud className="text-purple-accent" size={24} />,
      title: "Cloud First",
      description: "Designing modular, serverless cloud systems on AWS built for seamless scalability."
    },
    {
      icon: <HeartHandshake className="text-white" size={24} />,
      title: "User Focused",
      description: "Crafting beautiful responsive layouts and micro-interactions with absolute performance."
    }
  ];

  const handleDownload = () => {
    // Elegant download simulation/alert or just direct mock download
    const link = document.createElement("a");
    link.href = "#";
    link.setAttribute("download", "Promoth_R_Resume.pdf");
    // Directing to dummy download triggers download prompt in browser
    alert("Promoth R's Resume template download triggered successfully! (In production, this links to your compiled PDF)");
  };

  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative digital-grid">
      
      {/* Wave Dividers are handled in App.tsx or before/after */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header telemetry tag */}
        <div className="flex items-center gap-2 mb-12">
          <span className="w-8 h-[2px] bg-ferrari inline-block"></span>
          <span className="font-mono text-xs text-ferrari tracking-widest uppercase font-bold">01 / OVERVIEW</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Premium Profile Card (4 Columns) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="relative group rounded-md overflow-hidden bg-[#0F0F0F] border border-white/5 shadow-2xl">
              
              {/* Dynamic top racer border */}
              <div className="h-2.5 bg-gradient-to-r from-ferrari via-ferrari/70 to-[#6C3CE1] w-full" />
              
              <div className="p-8 flex flex-col items-center text-center">
                
                {/* Initials avatar RP */}
                <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-ferrari/10 to-purple-accent/15 border-2 border-ferrari/40 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(232,0,45,0.15)] group-hover:border-ferrari transition-all duration-500">
                  <span className="text-3xl font-black font-sans text-white tracking-widest bg-gradient-to-r from-white to-stone-450 bg-clip-text">
                    RP
                  </span>
                  {/* Subtle orbiting visual dot */}
                  <div className="absolute -top-1 -left-1 w-3.5 h-3.5 bg-ferrari rounded-full border border-white/80 animate-pulse" />
                </div>

                {/* Name */}
                <h3 className="text-2xl font-black tracking-tight text-white mb-2">
                  Promoth R
                </h3>

                {/* Location indicator */}
                <div className="flex items-center gap-1.5 text-stone-400 font-mono text-xs uppercase tracking-widest mb-6">
                  <MapPin size={13} className="text-ferrari" />
                  <span>Chennai, India</span>
                </div>

                {/* Badges container */}
                <div className="flex flex-col gap-2 w-full mt-2">
                  <div className="px-4 py-2 bg-[#141414] border border-white/5 rounded-sm text-xs font-mono text-stone-300 font-medium tracking-wide">
                    🏎️ Full Stack Developer
                  </div>
                  <div className="px-4 py-2 bg-[#141414] border border-white/5 rounded-sm text-xs font-mono text-stone-300 font-medium tracking-wide">
                    🏢 Hexaware Developer
                  </div>
                  <div className="px-4 py-2 bg-gradient-to-r from-purple-accent/10 to-stone-900 border border-purple-accent/15 rounded-sm text-xs font-mono text-purple-300 font-semibold tracking-wide">
                    ☁️ AWS Solution Architect
                  </div>
                </div>

                {/* Telemetry metadata block */}
                <div className="mt-8 border-t border-white/5 pt-6 w-full grid grid-cols-2 gap-4 text-left">
                  <div>
                    <span className="block text-[9px] text-stone-500 font-mono">STATUS</span>
                    <span className="text-xs font-mono text-emerald-400 font-bold uppercase">READY_</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-stone-500 font-mono">CADENCE</span>
                    <span className="text-xs font-mono text-stone-300">100% EXCELLENCE</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT: Biography & Highlights (8 Columns) */}
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            
            <h2 className="text-2xl sm:text-3xl md:text-4.5xl font-black tracking-tight text-white mb-6">
              Building the web. <span className="text-ferrari">Architecting the cloud.</span>
            </h2>

            <p className="text-stone-300 text-base md:text-lg leading-relaxed mb-10 font-light select-text">
              I am Promoth R, a final-year student and developer at <strong className="text-white font-medium">Hexaware Technologies</strong>. I am growing through real-world projects, professional mentorship, and consistent learning in React.js, Node.js, Spring Boot, MySQL, and AWS cloud technologies. I strive to combine the precision of cloud engineering with the quick agility of modern frontend frameworks.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-10">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-sm bg-[#0F0F0F] border border-white/5 hover:border-ferrari/30 hover:shadow-[0_5px_15px_rgba(232,0,45,0.05)] transition-all duration-300 group"
                >
                  <div className="mb-4 bg-stone-900 w-12 h-12 rounded-sm flex items-center justify-center border border-white/5 group-hover:border-ferrari/20 transition-all">
                    {item.icon}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 tracking-wide font-sans">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed font-sans font-light">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Resume Button */}
            <button
              onClick={handleDownload}
              className="px-8 py-3.5 bg-[#141414] hover:bg-[#1C1C1C] text-stone-250 border border-white/10 hover:border-ferrari hover:text-white flex items-center gap-2 font-mono text-sm tracking-wider uppercase transition-all rounded-sm group font-medium"
            >
              <Download size={16} className="text-ferrari group-hover:animate-bounce" />
              Download Resume
            </button>

          </div>

        </div>

      </div>

      {/* Curved SVG Wave Divider at Section base */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px]" fill="#0F0F0F">
          <path d="M0,60 C150,10 350,10 500,60 C650,110 850,110 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
      </div>

    </section>
  );
}
