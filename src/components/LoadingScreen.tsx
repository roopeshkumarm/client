import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [logoText, setLogoText] = useState("");
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Character-by-character logo animation: "." -> ".R" -> ".RP"
    const textSequence = [".", ".R", ".RP"];
    
    const textTimer1 = setTimeout(() => setLogoText(textSequence[0]), 200);
    const textTimer2 = setTimeout(() => setLogoText(textSequence[1]), 500);
    const textTimer3 = setTimeout(() => setLogoText(textSequence[2]), 900);

    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Accelerating/variable speed for cinematic feel
        const step = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + step, 100);
      });
    }, 120);

    // Complete loading after 1.8s
    const fadeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 1800);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2100); // Allow 300ms for smooth CSS transition fadeout

    return () => {
      clearTimeout(textTimer1);
      clearTimeout(textTimer2);
      clearTimeout(textTimer3);
      clearInterval(progressInterval);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      id="loading-screen"
      style={{
        transition: "opacity 300ms cubic-bezier(0.4, 0, 0.2, 1)",
      }}
      className={`fixed inset-0 bg-[#0A0A0A] z-[9999] flex flex-col items-center justify-center font-sans ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Background Subtle Tech Grid */}
      <div className="absolute inset-0 digital-grid opacity-10 pointer-events-none" />

      {/* Atmospheric red/purple radial glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-ferrari/10 blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-accent/10 blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }} />

      <div className="relative text-center flex flex-col items-center max-w-sm w-full px-6">
        {/* Monospace Glowing Character Logo */}
        <div className="h-20 flex items-center justify-center">
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-widest text-white drop-shadow-[0_0_15px_rgba(232,0,45,0.6)] select-none">
            {logoText || <span className="opacity-0">.</span>}
            <span className="animate-[ping_0.8s_infinite] text-ferrari inline-block ml-1">|</span>
          </h1>
        </div>

        {/* Cinematic Dashboard Status Line */}
        <div className="mt-8 mb-4 w-full text-left flex justify-between text-xs text-stone-500 font-mono tracking-wider">
          <span>SYSTEM: STANDBY</span>
          <span>{progress}% REGISTERED</span>
        </div>

        {/* Ferrari Red Horizontal Progress Bar */}
        <div className="w-full bg-[#1A1A1A] h-1.5 rounded-full overflow-hidden border border-white/5 relative">
          <div
            className="h-full bg-ferrari shadow-[0_0_12px_#E8002D] rounded-full transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Initialising status text */}
        <div className="mt-4 flex items-center gap-2 text-stone-400 font-mono text-sm tracking-widest uppercase">
          <svg className="animate-spin h-4 w-4 text-ferrari" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="font-medium animate-pulse">Initialising…</span>
        </div>

        {/* F1 Tech telemetry indicators */}
        <div className="mt-12 grid grid-cols-3 gap-8 border-t border-white/5 pt-4 w-full">
          <div className="text-center">
            <span className="block text-[9px] text-stone-500 font-mono">STABILITY</span>
            <span className="text-xs font-mono text-emerald-400 font-bold">OPTIMAL</span>
          </div>
          <div className="text-center">
            <span className="block text-[9px] text-stone-500 font-mono">BANDWIDTH</span>
            <span className="text-xs font-mono text-ferrari font-bold">MAXIMUM</span>
          </div>
          <div className="text-center">
            <span className="block text-[9px] text-stone-500 font-mono">LOCATION</span>
            <span className="text-xs font-mono text-white">MAA (IN)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
