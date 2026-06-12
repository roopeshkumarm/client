import { useState, useEffect, useRef } from "react";
import { Briefcase, GraduationCap, Calendar, Network } from "lucide-react";

export default function ProfessionalJourney() {
  const [visibleEntries, setVisibleEntries] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const timelineEntries = [
    {
      id: 1,
      period: "2026 – Present",
      title: "Final Year Student & Developer",
      organization: "Hexaware Technologies",
      description: "Currently pursuing final year while working as a developer at Hexaware Technologies, gaining real-world software engineering experience and contributing to enterprise-level learning and project development.",
      icon: <Briefcase size={20} className="text-ferrari animate-pulse" />,
      tag: "Enterprise"
    },
    {
      id: 2,
      period: "2023 – 2025",
      title: "Freelance Web Developer",
      organization: "Self-Employed",
      description: "Built responsive websites, portfolio applications, and full-stack projects using React.js, Node.js, Spring Boot, MySQL, and AWS technologies.",
      icon: <GraduationCap size={20} className="text-purple-accent" />,
      tag: "Independent"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = Number(entry.target.getAttribute("data-id"));
            setVisibleEntries((prev) => (prev.includes(id) ? prev : [...prev, id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(".timeline-card-trigger");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="journey" ref={containerRef} className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-purple-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header telemetry tag */}
        <div className="flex items-center gap-2 mb-16">
          <span className="w-8 h-[2px] bg-ferrari inline-block"></span>
          <span className="font-mono text-xs text-ferrari tracking-widest uppercase font-bold">03 / TIMELINE</span>
        </div>

        {/* Section title */}
        <div className="text-left mb-16">
          <h3 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Professional Journey
          </h3>
          <p className="text-stone-400 text-sm max-w-xl font-sans font-light">
            Tracking the technical milestones and career checkpoints defining my software engineering and architecture trajectory.
          </p>
        </div>

        {/* Alternate vertical timeline wrapper */}
        <div className="relative mt-12">
          
          {/* Central Vertical Red Line (Hidden below md screens) */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-ferrari via-[#6C3CE1] to-transparent transform md:-translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-12 md:space-y-20">
            {timelineEntries.map((entry, index) => {
              const isEven = index % 2 === 0;
              const isVisible = visibleEntries.includes(entry.id);

              return (
                <div
                  key={entry.id}
                  data-id={entry.id}
                  className="timeline-card-trigger relative flex flex-col md:flex-row items-start md:items-center justify-between"
                >
                  {/* Left block - containing left-side card (md screens only) */}
                  <div className="w-full md:w-[45%] order-2 md:order-1">
                    {isEven && (
                      <div
                        style={{
                          transform: isVisible ? "translateX(0)" : "translateX(-50px)",
                          opacity: isVisible ? 1 : 0,
                          transition: "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                        }}
                        className="bg-[#0F0F0F] border border-white/5 hover:border-ferrari/30 hover:shadow-[0_4px_20px_rgba(232,0,45,0.05)] p-6 lg:p-8 rounded-sm text-left relative transition-all duration-300 group"
                      >
                        {/* Red glow indicator on active cards */}
                        <div className="absolute top-0 left-0 w-2 h-full bg-ferrari" />
                        
                        {/* Header metadata row */}
                        <div className="flex items-center justify-between gap-4 mb-4 select-none">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-900 border border-white/10 rounded-sm text-[10px] font-mono font-bold tracking-widest text-[#E8002D] uppercase">
                            <Calendar size={11} />
                            {entry.period}
                          </span>
                          <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider font-semibold">
                            {entry.tag}
                          </span>
                        </div>

                        {/* Title & Organization */}
                        <h4 className="text-xl font-bold text-white mb-1 group-hover:text-ferrari transition-colors">
                          {entry.title}
                        </h4>
                        <h5 className="text-sm font-medium text-stone-300 mb-4 tracking-wide font-sans">
                          {entry.organization}
                        </h5>

                        <p className="text-xs sm:text-sm text-stone-400 leading-relaxed font-sans font-light">
                          {entry.description}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Desktop Middle Node */}
                  <div className="absolute left-6 md:left-1/2 w-8 h-8 rounded-full bg-[#111111] border border-ferrari flex items-center justify-center transform md:-translate-x-1/2 z-10 order-1 md:order-2 shadow-[0_0_10px_rgba(232,0,45,0.3)]">
                    <div className="w-2.5 h-2.5 rounded-full bg-ferrari animate-pulse" />
                  </div>

                  {/* Right block - containing right-side card */}
                  <div className="w-full md:w-[45%] order-2 md:order-3 pl-12 md:pl-0">
                    {/* Non-even, or on mobile, it defaults to stack */}
                    {(!isEven || true) && (
                      <div
                        style={{
                          transform: isVisible 
                            ? "translateX(0)" 
                            : isEven ? "translateX(-50px)" : "translateX(50px)",
                          opacity: isVisible ? 1 : 0,
                          transition: "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                        }}
                        // On desktop, we hide this block if isEven since it's already rendered in left block
                        className={`${
                          isEven ? "md:hidden" : ""
                        } bg-[#0F0F0F] border border-white/5 hover:border-purple-accent/30 hover:shadow-[0_4px_20px_rgba(108,60,225,0.05)] p-6 lg:p-8 rounded-sm text-left relative transition-all duration-300 group`}
                      >
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#6C3CE1]" />
                        
                        {/* Header metadata row */}
                        <div className="flex items-center justify-between gap-4 mb-4 select-none">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-900 border border-white/10 rounded-sm text-[10px] font-mono font-bold tracking-widest text-[#6C3CE1] uppercase">
                            <Calendar size={11} />
                            {entry.period}
                          </span>
                          <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider font-semibold">
                            {entry.tag}
                          </span>
                        </div>

                        {/* Title & Organization */}
                        <h4 className="text-xl font-bold text-white mb-1 group-hover:text-purple-accent transition-colors">
                          {entry.title}
                        </h4>
                        <h5 className="text-sm font-medium text-stone-300 mb-4 tracking-wide font-sans">
                          {entry.organization}
                        </h5>

                        <p className="text-xs sm:text-sm text-stone-400 leading-relaxed font-sans font-light">
                          {entry.description}
                        </p>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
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
