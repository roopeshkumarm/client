import { useEffect, useState, useRef } from "react";
import { Server, Database, Container, Cloud, ShieldAlert, Award, ArrowUpRight } from "lucide-react";

export default function Skills() {
  const [animate, setAnimate] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setAnimate(true);
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const rings = [
    {
      label: "React.js Dev",
      pct: 90,
      gradientId: "react-ring-grad"
    },
    {
      label: "Spring Boot Dev",
      pct: 85,
      gradientId: "spring-ring-grad"
    },
    {
      label: "AWS Architecture",
      pct: 80,
      gradientId: "aws-ring-grad"
    }
  ];

  const techStack = [
    { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Spring Boot", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
    { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" }
  ];

  // Circumference calculations (r=50 => C=314.16)
  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;

  return (
    <section id="skills" ref={containerRef} className="py-24 bg-[#0F0F0F] relative">
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-ferrari/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Telemetry Tag */}
        <div className="flex items-center gap-2 mb-16">
          <span className="w-8 h-[2px] bg-ferrari inline-block"></span>
          <span className="font-mono text-xs text-ferrari tracking-widest uppercase font-bold">02 / COMPETENCIES</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Circular Progress Rings (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="text-left">
              <h3 className="text-3xl font-black text-white mb-3">
                Core Metrics
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed font-sans font-light">
                Continuous performance metrics checked via real-world project deployment. Ring progress animates upon scrolling into focus.
              </p>
            </div>

            {/* Circular rings container */}
            <div className="flex flex-col gap-6 bg-[#0B0B0B] border border-white/5 p-8 rounded-sm">
              {rings.map((ring) => {
                // Stroke-dashoffset calculation
                const offset = animate 
                  ? circumference * (1 - ring.pct / 100) 
                  : circumference;

                return (
                  <div key={ring.label} className="flex items-center gap-6 group">
                    <div className="relative w-24 h-24 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                        <defs>
                          <linearGradient id={ring.gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#E8002D" /> {/* Ferrari Red */}
                            <stop offset="100%" stopColor="#6C3CE1" /> {/* Deep Purple */}
                          </linearGradient>
                        </defs>
                        {/* Background Ring */}
                        <circle
                          cx="60"
                          cy="60"
                          r={radius}
                          className="stroke-stone-900 fill-none"
                          strokeWidth={strokeWidth}
                        />
                        {/* Interactive Highlighted Ring */}
                        <circle
                          cx="60"
                          cy="60"
                          r={radius}
                          className="fill-none transition-all duration-[1200ms] ease-out-quint"
                          stroke={`url(#${ring.gradientId})`}
                          strokeWidth={strokeWidth}
                          strokeDasharray={circumference}
                          strokeDashoffset={offset}
                          strokeLinecap="round"
                        />
                      </svg>
                      {/* Percent overlay in middle */}
                      <span className="absolute text-sm font-black font-mono text-white">
                        {animate ? `${ring.pct}%` : "0%"}
                      </span>
                    </div>

                    <div className="text-left">
                      <h4 className="text-base font-bold text-white group-hover:text-ferrari transition-colors">
                        {ring.label}
                      </h4>
                      <p className="text-xs text-stone-500 font-mono tracking-wider">
                        TELEMETRY: OPTIMIZED
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Tech Stack & AWS Cert Cards (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="text-left">
              <h3 className="text-3xl font-black text-white mb-3">
                Agile Tech Stack
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed font-sans font-light">
                High-performance developer technologies mastered and applied across complete enterprise lifecycles.
              </p>
            </div>

            {/* Glowing Icon Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="bg-[#0B0B0B] border border-white/5 hover:border-ferrari/20 p-4 flex flex-col items-center justify-center text-center rounded-sm transition-all hover:scale-[1.03] group/tech"
                >
                  <img
                    src={tech.logo}
                    alt={`${tech.name} Logo`}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 mb-2 object-contain filter grayscale group-hover/tech:filter-none transition-all duration-300"
                  />
                  <span className="text-[11px] font-mono font-medium text-stone-400 group-hover/tech:text-white transition-colors">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Premium AWS Highlight Card */}
            <div className="border-l-4 border-ferrari bg-[#0B0B0B] p-6 lg:p-8 rounded-sm border border-white/5 text-left relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-accent/5 rounded-full blur-[40px] pointer-events-none group-hover:bg-ferrari/5 transition-all duration-500" />
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-stone-900 border border-white/10 flex items-center justify-center rounded-sm text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.15)] group-hover:scale-105 transition-all">
                    <Cloud size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-white tracking-wide">
                      AWS Solution Architect
                    </h4>
                    <div className="inline-flex items-center gap-1 mt-1 text-[10px] font-mono tracking-widest text-amber-400 font-bold uppercase bg-amber-500/10 px-2 py-0.5 rounded-full">
                      <Award size={10} className="text-amber-400" />
                      Cloud Certified
                    </div>
                  </div>
                </div>

                <a
                  href="https://drive.google.com/file/d/1_X1JrC8B_UJ0RhRSGCPWRxTmFtuktKyI/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs font-mono font-bold tracking-widest text-[#E8002D] hover:text-white transition-colors uppercase cursor-pointer"
                >
                  <span>View Credentials</span>
                  <ArrowUpRight size={14} className="text-ferrari" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Curved SVG Wave Divider at Section base */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px]" fill="#0A0A0A">
          <path d="M0,60 C150,110 350,110 500,60 C650,10 850,10 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
}
