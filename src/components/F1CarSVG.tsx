import { motion } from "motion/react";

export default function F1CarSVG() {
  return (
    <div className="relative w-full max-w-2xl aspect-[16/10] flex items-center justify-center">
      {/* Dynamic Backglow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-ferrari/20 to-purple-accent/10 rounded-full blur-[100px] animate-pulse-glow" />

      <motion.svg
        viewBox="0 0 800 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 select-none"
        initial={{ x: 120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
      >
        <defs>
          {/* Carbon Fiber Texture Pattern */}
          <pattern id="carbon-fiber" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M0 3 L6 3 M3 0 L3 6" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            <path d="M0 0 L6 6" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          </pattern>

          {/* Ferrari Red Body Gradients */}
          <linearGradient id="ferrari-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF1E45" />
            <stop offset="50%" stopColor="#E8002D" />
            <stop offset="100%" stopColor="#9C001C" />
          </linearGradient>

          <linearGradient id="body-highlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#E8002D" />
            <stop offset="100%" stopColor="#121212" />
          </linearGradient>

          {/* Deep Carbon Black for mechanicals */}
          <linearGradient id="carbon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A2A2A" />
            <stop offset="50%" stopColor="#141414" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>

          {/* Gold Wheels / Brake Details */}
          <radialGradient id="wheel-accent" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE066" />
            <stop offset="40%" stopColor="#B38F00" />
            <stop offset="100%" stopColor="#1E1E1E" />
          </radialGradient>

          {/* Sleek shadow gradient */}
          <radialGradient id="car-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(232,0,45,0.3)" />
            <stop offset="60%" stopColor="rgba(10,10,10,0.8)" />
            <stop offset="100%" stopColor="rgba(10,10,10,0)" />
          </radialGradient>
        </defs>

        {/* Ambient shadow underneath */}
        <ellipse cx="400" cy="380" rx="350" ry="25" fill="url(#car-shadow)" />

        {/* Background Wind Tunnel Speed Lines (Animated with custom CSS/Vite) */}
        <g stroke="rgba(232, 0, 45, 0.4)" strokeWidth="1.5" strokeLinecap="round" className="animate-pulse">
          {/* Top speed lines */}
          <line x1="50" y1="120" x2="300" y2="120" strokeDasharray="30 15 10 20" />
          <line x1="180" y1="150" x2="450" y2="150" strokeDasharray="50 30" />
          <line x1="100" y1="180" x2="280" y2="180" strokeDasharray="15 40 10" />
          {/* Bottom ground lines */}
          <line x1="20" y1="390" x2="780" y2="390" stroke="rgba(108, 60, 225, 0.4)" strokeDasharray="100 80 40 50" strokeWidth="2" />
          <line x1="300" y1="410" x2="680" y2="410" stroke="rgba(232, 0, 45, 0.3)" strokeDasharray="80 120" />
        </g>

        {/* ==================== F1 CAR MODEL (Side-Profile Aero Rendering) ==================== */}
        
        {/* Rear Wing / Spoiler (Heavy Aero Impact) */}
        {/* Main wing structure */}
        <path d="M 120 180 L 175 180 L 165 240 L 110 240 Z" fill="url(#carbon-grad)" stroke="#E8002D" strokeWidth="1.5" />
        {/* Wing flap (F1 DRS zone) */}
        <path d="M 115 175 C 135 168, 160 168, 180 175 L 175 190 C 155 185, 135 185, 120 190 Z" fill="#E8002D" stroke="#FFFFFF" strokeWidth="1" />
        {/* Endplates */}
        <path d="M 100 170 L 130 170 L 130 255 L 100 255 Z" fill="#1A1A1A" stroke="#E8002D" strokeWidth="1.5" />
        {/* Support Pillar */}
        <path d="M 145 240 L 155 240 L 155 285 L 145 285 Z" fill="url(#carbon-grad)" />

        {/* Engine Cover & Shark Fin (With .RP Branding line) */}
        <path d="M 180 200 L 250 200 C 310 200, 315 270, 380 270 L 380 320 L 180 320 Z" fill="url(#ferrari-grad)" />
        {/* Carbon engine intake pod at top */}
        <path d="M 290 195 C 310 195, 335 210, 335 235 C 335 250, 310 255, 290 255 Z" fill="url(#carbon-grad)" stroke="#FFFFFF" strokeWidth="1" />
        <path d="M 295 205 C 305 205, 320 215, 320 230 C 320 242, 305 247, 295 247 Z" fill="#0A0A0A" /> {/* Intake hole */}
        
        {/* Shark Fin edge line */}
        <path d="M 175 202 L 285 202" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

        {/* Main Monocoque Chassis / Cockpit Frame */}
        {/* Main sweeping red body from back-to-front */}
        <path d="M 330 255 Q 430 255, 480 280 T 680 325 T 760 325 L 755 355 L 300 355 Z" fill="url(#ferrari-grad)" />
        
        {/* Sleek pure-white racing stripes matching Ferrari dynamics */}
        <path d="M 320 310 Q 520 290, 680 330 L 678 338 Q 520 298, 320 318 Z" fill="#FFFFFF" />
        <path d="M 400 322 Q 540 310, 630 338 L 628 344 Q 540 316, 400 328 Z" fill="#A78BFA" opacity="0.4" /> {/* Purple-accent stripe */}

        {/* Sidepods & Air Intakes */}
        <path d="M 360 280 C 400 280, 440 290, 450 310 L 450 345 L 360 345 Z" fill="#111111" stroke="url(#ferrari-grad)" strokeWidth="2" />
        <path d="M 365 290 C 385 290, 420 300, 425 315 L 425 340 L 365 340 Z" fill="#0A0A0A" /> {/* Sidepod inlet */}

        {/* Cockpit & Dynamic Driver Helmet Shield */}
        <path d="M 410 250 C 425 240, 460 240, 475 270 Z" fill="url(#carbon-grad)" stroke="#FFFFFF" strokeWidth="1" />
        {/* Jet black windscreen */}
        <path d="M 465 260 L 485 272 L 478 280 L 458 267 Z" fill="#000000" />
        {/* Red/White Driver Helmet (Cinematic Easter Egg) */}
        <circle cx="440" cy="262" r="14" fill="#E8002D" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M 438 254 C 448 254, 452 262, 452 268 L 442 268 Z" fill="#111" /> {/* Visor */}
        
        {/* Halo Protection System */}
        <path d="M 432 272 C 450 252, 490 262, 500 282" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M 432 272 C 450 252, 490 262, 500 282" stroke="#222" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Front Nose & Front Wing Section (Aero Precision) */}
        {/* Ultra-slender front nose cone wrapping around */}
        <path d="M 680 325 L 755 325 C 770 325, 775 332, 775 340 L 750 345 Z" fill="url(#ferrari-grad)" stroke="#FFFFFF" strokeWidth="0.8" />
        {/* Front Nose Tip .RP brand panel */}
        <rect x="735" y="322" width="22" height="10" rx="3" fill="#0A0A0A" stroke="#E8002D" strokeWidth="1" />
        <text x="746" y="329" fill="#E8002D" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">RP</text>

        {/* Front Spoiler / Multi-element wing */}
        <path d="M 740 338 L 795 338 L 790 355 L 735 348 Z" fill="url(#carbon-grad)" />
        <path d="M 750 346 L 798 346" stroke="#E8002D" strokeWidth="2.5" />
        <path d="M 752 351 L 794 351" stroke="#FFFFFF" strokeWidth="1" />
        {/* Front wing endplate */}
        <path d="M 788 332 L 795 332 L 795 360 L 788 360 Z" fill="#E8002D" stroke="#FFFFFF" strokeWidth="1" />

        {/* Rear Wheel & Suspension Wishbones */}
        {/* Carbon suspension links */}
        <line x1="180" y1="310" x2="250" y2="350" stroke="#444444" strokeWidth="4" />
        <line x1="250" y1="310" x2="220" y2="350" stroke="#222222" strokeWidth="4.5" />
        
        {/* Beautiful F1 Heavy Duty Slick Rear Tire */}
        <g id="rear-tire">
          {/* Wheel shadow background */}
          <circle cx="215" cy="325" r="62" fill="#050505" />
          {/* Outer Ring tire wall */}
          <circle cx="215" cy="325" r="58" fill="url(#carbon-grad)" stroke="#111" strokeWidth="2" />
          {/* Pirelli Red Brand Striping */}
          <circle cx="215" cy="325" r="44" fill="none" stroke="#E8002D" strokeWidth="3" strokeDasharray="30 15 45 10" />
          <text x="215" y="328" fill="#E8002D" fontSize="6.5" fontWeight="black" fontFamily="monospace" textAnchor="middle" letterSpacing="1">F1 FERRARI</text>
          {/* Inner Metal Rim */}
          <circle cx="215" cy="325" r="30" fill="#1C1C1C" stroke="#333" strokeWidth="2" />
          {/* Gold spoke accent details / Brake Rotor */}
          <circle cx="215" cy="325" r="21" fill="url(#wheel-accent)" />
          {/* Wheel Nut Center */}
          <circle cx="215" cy="325" r="7" fill="#000" />
          <circle cx="215" cy="325" r="4" fill="#E8002D" />
        </g>

        {/* Front Wheel & Suspension Wishbones */}
        {/* Suspension rods */}
        <line x1="590" y1="330" x2="650" y2="350" stroke="#444" strokeWidth="3" />
        <line x1="650" y1="330" x2="620" y2="350" stroke="#222" strokeWidth="3.5" />

        {/* Front Tire (Smaller for perspective/profile precision) */}
        <g id="front-tire">
          <circle cx="620" cy="335" r="54" fill="#050505" />
          <circle cx="620" cy="335" r="50" fill="url(#carbon-grad)" stroke="#111" strokeWidth="2" />
          {/* Pirelli Red Brand Striping */}
          <circle cx="620" cy="335" r="38" fill="none" stroke="#E8002D" strokeWidth="2.5" strokeDasharray="25 10 35 15" />
          <text x="620" y="337.5" fill="#E8002D" fontSize="5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">FERRARI</text>
          {/* Inner Rim */}
          <circle cx="620" cy="335" r="26" fill="#1C1C1C" stroke="#333" strokeWidth="1.5" />
          {/* Gold spokes */}
          <circle cx="620" cy="335" r="18" fill="url(#wheel-accent)" />
          {/* Wheel Nut Center */}
          <circle cx="620" cy="335" r="6" fill="#000" />
          <circle cx="620" cy="335" r="3" fill="#E8002D" />
        </g>

        {/* Floor Board & Diffuser (Ground Effect Carbon styling) */}
        <path d="M 270 355 L 570 355 L 565 365 L 275 365 Z" fill="#080808" stroke="url(#carbon-grad)" strokeWidth="1" />
        {/* Titanium skid block sparks simulation (Rear dynamic lines) */}
        <g opacity="0.8">
          <line x1="270" y1="365" x2="230" y2="370" stroke="#FFE066" strokeWidth="2" strokeDasharray="5 15" />
          <line x1="285" y1="365" x2="250" y2="368" stroke="#FFA64D" strokeWidth="1.5" strokeDasharray="10 10" />
          <line x1="260" y1="365" x2="210" y2="373" stroke="#FFE066" strokeWidth="1" strokeDasharray="2 12" />
        </g>
      </motion.svg>
    </div>
  );
}
