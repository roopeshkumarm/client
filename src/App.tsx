import { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import ProfessionalJourney from "./components/ProfessionalJourney";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Detect mobile touch devices to disable custom crosshair cursor gracefully
    const checkTouch = () => {
      setIsMobile(
        window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 1024
      );
    };

    checkTouch();
    window.addEventListener("resize", checkTouch);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", checkTouch);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className={`min-h-screen bg-[#0A0A0A] relative selection:bg-ferrari selection:text-white ${!isMobile && !isLoading ? "custom-cursor-active" : ""}`}>
      
      {/* 2. LOADING SCREEN */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Main Content (reveals when loaded) */}
      {!isLoading && (
        <div className="flex flex-col relative w-full overflow-hidden">
          
          {/* Custom Desktop F1 Crosshair Cursor */}
          {!isMobile && (
            <div
              className="fixed w-7 h-7 pointer-events-none z-[10000] mix-blend-screen -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              style={{
                left: `${mousePos.x}px`,
                top: `${mousePos.y}px`,
                transition: "left 0.05s ease-out, top 0.05s ease-out",
              }}
            >
              {/* Outer circle layout */}
              <div className="absolute inset-0 rounded-full border border-ferrari/40 scale-100" />
              
              {/* Inner crosshair laser point */}
              <div className="w-1.5 h-1.5 rounded-full bg-ferrari shadow-[0_0_8px_#E8002D]" />
              
              {/* Mini cross hair coordinate markers */}
              <div className="absolute top-0 bottom-0 w-[1px] bg-ferrari/20 h-full scale-y-125" />
              <div className="absolute left-0 right-0 h-[1px] bg-ferrari/20 w-full scale-x-125" />
            </div>
          )}

          {/* 3. NAVBAR */}
          <Navbar />

          <main className="w-full relative">
            {/* 4. HERO SECTION */}
            <Hero />

            {/* 5. STATS BAR */}
            <StatsBar />

            {/* 6. ABOUT ME SECTION */}
            <AboutMe />

            {/* 7. SKILLS SECTION */}
            <Skills />

            {/* 8. PROFESSIONAL JOURNEY */}
            <ProfessionalJourney />

            {/* 9. PROJECTS SECTION */}
            <Projects />

            {/* 11. CONTACT SECTION */}
            <Contact />
          </main>

          {/* 12. FOOTER */}
          <Footer />

        </div>
      )}
    </div>
  );
}

