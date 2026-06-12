import { useState } from "react";
import { FolderGit2, ArrowUpRight, ExternalLink, Globe } from "lucide-react";

export default function Projects() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { title: "All Projects", category: "all" },
    { title: "Frontend & Full Stack", category: "fullstack" },
    { title: "Creative & Animation", category: "creative" }
  ];

  const projectsData = [
    {
      id: 1,
      name: "Indu's Kitchen",
      category: "fullstack",
      description: "A modern restaurant and food ordering platform designed to deliver an elegant digital dining experience. Features menu browsing, responsive design, food showcase sections, and an intuitive user experience focused on customer engagement.",
      tags: ["HTML", "CSS", "JavaScript", "React.js"],
      link: "https://github.com/promoth23/indus-kitchen.git",
      // Specialized premium HTML mockup screenshot
      mockup: (
        <div className="w-full h-full bg-[#181212] overflow-hidden rounded-t relative flex flex-col justify-between p-4 group-hover:scale-105 transition-all duration-500">
          <div className="flex items-center justify-between border-b border-orange-500/10 pb-2">
            <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest">INDU'S KITCHEN ©</span>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            </div>
          </div>
          {/* Menu Browsing Frame Mock */}
          <div className="my-2 border border-white/5 bg-[#0F0F0F] rounded p-2 flex flex-col gap-1.5">
            <div className="flex gap-2 items-center">
              <div className="w-7 h-7 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs">🍲</div>
              <div className="flex-1 text-left">
                <div className="h-2 bg-stone-700 rounded w-24 mb-1" />
                <div className="h-1.5 bg-stone-800 rounded w-12" />
              </div>
              <div className="text-[9px] font-mono text-orange-400 font-bold">$14.50</div>
            </div>
            <div className="flex gap-2 items-center opacity-70">
              <div className="w-7 h-7 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs">🍷</div>
              <div className="flex-1 text-left">
                <div className="h-2 bg-stone-700 rounded w-16 mb-1" />
                <div className="h-1.5 bg-stone-800 rounded w-8" />
              </div>
              <div className="text-[9px] font-mono text-orange-400 font-bold">$6.00</div>
            </div>
          </div>
          <div className="flex justify-between items-center text-[9px] font-mono text-stone-500 bg-[#0C0C0C] p-1.5 rounded border border-white/5 text-left">
            <span>CART: 2 ITEMS</span>
            <span className="text-emerald-400 font-semibold uppercase">TOTAL: $20.50</span>
          </div>
        </div>
      )
    },
    {
      id: 2,
      name: "Voting App",
      category: "fullstack",
      description: "A secure voting management application built to handle voter registration, candidate management, vote submission, and result tracking. Designed with scalability, transparency, and reliable data handling.",
      tags: ["React.js", "Node.js", "Express.js", "MySQL"],
      link: "https://github.com/promoth23",
      mockup: (
        <div className="w-full h-full bg-[#0D1117] overflow-hidden rounded-t relative flex flex-col justify-between p-4 group-hover:scale-105 transition-all duration-500">
          <div className="flex items-center justify-between border-b border-purple-500/10 pb-2">
            <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">🗳️ BALLOT_ENGINE</span>
            <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 uppercase font-bold animate-pulse">ACTIVE SECURE</span>
          </div>
          {/* Security dashboard mock */}
          <div className="my-2 border border-white/5 bg-[#07090E] rounded p-3 text-left">
            <div className="mb-2">
              <div className="h-1.5 bg-stone-700 w-24 rounded mb-1" />
              <div className="w-full bg-stone-900 h-2 rounded overflow-hidden">
                <div className="h-full bg-gradient-to-r from-ferrari to-purple-accent w-4/5" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="p-1 border border-white/5 rounded text-center">
                <span className="block text-[7px] text-stone-500 font-mono">CANDIDATE A</span>
                <span className="text-[10px] font-bold font-mono text-white">82%</span>
              </div>
              <div className="p-1 border border-white/5 rounded text-center">
                <span className="block text-[7px] text-stone-500 font-mono">CANDIDATE B</span>
                <span className="text-[10px] font-bold font-mono text-white">18%</span>
              </div>
            </div>
          </div>
          <div className="text-[9px] font-mono text-stone-500 text-center uppercase tracking-tight">
            DATABASE: MYSQL INSTANCE
          </div>
        </div>
      )
    },
    {
      id: 3,
      name: "Spider-Man",
      category: "creative",
      description: "A cinematic Spider-Man themed web experience showcasing advanced frontend design, animations, responsive layouts, and immersive visual storytelling inspired by superhero aesthetics.",
      tags: ["HTML", "CSS", "JavaScript", "Animation"],
      link: "https://github.com/promoth23/SPIDER-MAN.git",
      mockup: (
        <div className="w-full h-full bg-[#0A0505] overflow-hidden rounded-t relative flex flex-col justify-between p-4 group-hover:scale-105 transition-all duration-500 border border-red-950/20">
          <div className="flex items-center justify-between border-b border-red-500/10 pb-2">
            <span className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-widest">SPIDEY_STATION</span>
            <div className="w-2.5 h-2.5 bg-red-650 rounded-full border border-[#E8002D]" />
          </div>
          {/* Web overlay grid */}
          <div className="my-2 border border-red-800/20 bg-gradient-to-br from-red-950/20 to-black rounded p-3 relative h-20 flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-full h-full stroke-red-600/30 stroke-1 absolute inset-0">
              <path d="M 50 10 L 50 90 M 10 50 L 90 50 M 20 20 L 80 80 M 20 80 L 80 20" />
              <path d="M 50 25 Q 35 35, 25 50 Q 35 65, 50 75 Q 65 65, 75 50 Q 65 35, 50 25 Z" fill="none" />
              <path d="M 50 35 Q 40 42, 35 50 Q 40 58, 50 65 Q 60 58, 65 50 Q 60 42, 50 35 Z" fill="none" />
            </svg>
            <span className="font-sans text-[11px] font-black tracking-widest text-[#E8002D] animate-pulse drop-shadow-[0_0_8px_rgba(232,0,45,0.8)] relative z-10 select-none">
              WEB ACTIVE
            </span>
          </div>
          <div className="text-[9px] font-mono text-stone-550 text-center uppercase tracking-tight">
            Storytelling Frontend v1.0
          </div>
        </div>
      )
    }
  ];

  const filteredProjects = activeTab === 0 
    ? projectsData 
    : projectsData.filter(p => p.category === tabs[activeTab].category);

  return (
    <section id="projects" className="py-24 bg-[#0F0F0F] relative">
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-ferrari/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header telemetry tag */}
        <div className="flex items-center gap-2 mb-16">
          <span className="w-8 h-[2px] bg-ferrari inline-block"></span>
          <span className="font-mono text-xs text-ferrari tracking-widest uppercase font-bold">04 / DISPATCHES</span>
        </div>

        {/* Section title and tabs controller */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="text-left">
            <h3 className="text-3xl sm:text-4xl font-black text-white mb-3">
              Core Deliveries
            </h3>
            <p className="text-stone-400 text-sm max-w-xl font-sans font-light">
              Interactive client productions, secure databases, and thematic frontends. Hover cards to reveal racing team outlines.
            </p>
          </div>

          {/* Premium Glowing Tab selector */}
          <div className="flex flex-wrap items-center gap-2 bg-[#0B0B0B] border border-white/5 p-1 rounded">
            {tabs.map((tab, i) => (
              <button
                key={tab.title}
                onClick={() => setActiveTab(i)}
                className={`px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-300 rounded-sm cursor-pointer ${
                  activeTab === i
                    ? "bg-ferrari text-white shadow-[0_0_12px_#E8002D]"
                    : "text-stone-400 hover:text-white"
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-[#0B0B0B] rounded-sm overflow-hidden border border-white/5 hover:border-ferrari/30 transition-all duration-500 flex flex-col justify-between group h-full shadow-[0_8px_30px_rgb(0,0,0,0.4)]"
              style={{
                animation: "slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) both"
              }}
            >
              
              {/* Screenshot mockup visual */}
              <div className="h-56 bg-stone-900 border-b border-white/5 flex items-center justify-center p-6 relative overflow-hidden select-none">
                <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-[#0B0B0B] to-transparent pointer-events-none" />
                {project.mockup}
              </div>

              {/* Text metadata */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between items-start text-left">
                
                <div className="w-full">
                  {/* Category icon indicator */}
                  <div className="flex items-center gap-2 text-[10px] font-mono text-stone-500 uppercase font-bold tracking-widest mb-3">
                    <FolderGit2 size={13} className="text-ferrari" />
                    <span>DEPLOYED LIVE</span>
                  </div>

                  {/* Name */}
                  <h4 className="text-2xl font-black text-white mb-3 tracking-tight group-hover:text-ferrari transition-colors">
                    {project.name}
                  </h4>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-stone-440 font-light leading-relaxed mb-6 font-sans select-text">
                    {project.description}
                  </p>
                </div>

                <div className="w-full">
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-sm bg-stone-900 border border-white/5 text-[10px] font-mono text-stone-400 font-semibold uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* VIEW project action */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest text-[#E8002D] hover:text-white transition-colors uppercase cursor-pointer"
                  >
                    <span>View Project</span>
                    <ExternalLink size={13} className="text-ferrari group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Curved SVG Wave Divider at Section base */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px]" fill="#0A0A0A">
          <path d="M0,60 C150,10 350,10 500,60 C650,110 850,110 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
      </div>

    </section>
  );
}
