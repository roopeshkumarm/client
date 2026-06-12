import { useEffect, useState, useRef, Dispatch, SetStateAction } from "react";

export default function StatsBar() {
  const [yearsCount, setYearsCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          
          // Trigger animations using requestAnimationFrame
          animateCount(1, setYearsCount, 1200);
          animateCount(10, setProjectsCount, 1500);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCount = (
    target: number,
    setValue: Dispatch<SetStateAction<number>>,
    duration: number
  ) => {
    let startTimestamp: number | null = null;
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      setValue(Math.floor(progress * target));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };
    
    window.requestAnimationFrame(step);
  };

  return (
    <div 
      ref={containerRef}
      className="bg-[#080808] border-y border-white/5 py-10 relative overflow-hidden"
    >
      <div className="absolute inset-0 digital-grid opacity-5" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 items-center">
          
          {/* Stat 1 */}
          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono text-white mb-2 flex items-center select-none">
              <span className="text-ferrari">{yearsCount}</span>
              <span className="text-ferrari">+</span>
            </div>
            <p className="text-[10px] sm:text-xs font-mono text-stone-400 tracking-widest uppercase">
              Years Learning &amp; Building
            </p>
          </div>

          {/* Separation line for md+ screens */}
          <div className="hidden md:flex flex-col items-center justify-center text-center border-l border-ferrari/40 h-12">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono text-white mb-2 flex items-center select-none">
              <span className="text-white ml-4">{projectsCount}</span>
              <span className="text-ferrari">+</span>
            </div>
            <p className="text-[10px] sm:text-xs font-mono text-stone-400 tracking-widest uppercase ml-4">
              Projects Practiced
            </p>
          </div>

          {/* Stat 2 (Mobile grid layout doesn't use vertical lines but splits cleanly) */}
          <div className="flex md:hidden flex-col items-center justify-center text-center px-4 border-l border-ferrari/25">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono text-white mb-2 flex items-center select-none">
              <span className="text-ferrari">{projectsCount}</span>
              <span className="text-ferrari">+</span>
            </div>
            <p className="text-[10px] sm:text-xs font-mono text-stone-400 tracking-widest uppercase">
              Projects Practiced
            </p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center justify-center text-center px-4 border-l border-ferrari/40">
            <div className="text-xl sm:text-2xl lg:text-3.5xl font-extrabold text-white mb-2 tracking-tight select-none">
              <span className="bg-gradient-to-r from-white to-stone-400 bg-clip-text text-transparent">Hexaware</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-ferrari/10 border border-ferrari/20 text-[9px] font-mono font-bold tracking-widest uppercase text-ferrari">
              Selected Developer
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col items-center justify-center text-center px-4 border-l border-ferrari/40">
            <div className="text-xl sm:text-2xl lg:text-3.5xl font-extrabold text-white mb-2 tracking-tight select-none">
              <span className="text-ferrari">AWS</span> Solution
            </div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-purple-accent/10 border border-purple-accent/20 text-[9px] font-mono font-bold tracking-widest uppercase text-purple-accent">
              Architect
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
