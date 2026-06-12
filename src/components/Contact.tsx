import { useState, ChangeEvent, FormEvent } from "react";
import { Mail, Phone, Send, MapPin, Sparkles } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Form submission utilizing direct mailto link to promothpromoth851@gmail.com
    const subject = `Portfolio Contact from ${formData.firstName} ${formData.lastName}`;
    const body = `Hi Promoth,\n\n${formData.message}\n\nSincerely,\n${formData.firstName} ${formData.lastName}\nEmail: ${formData.email}\nPhone: ${formData.phone}`;
    
    setTimeout(() => {
      window.location.href = `mailto:promothpromoth851@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      
      setIsSubmitting(false);
      alert("Form submitted! This triggers your native email client addressed to promothpromoth851@gmail.com.");
    }, 800);
  };

  return (
    <section 
      id="contact" 
      className="py-24 relative overflow-hidden bg-gradient-to-br from-purple-accent/90 to-ferrari text-white select-text"
    >
      {/* Heavy mesh grid mapping on top of gradient */}
      <div className="absolute inset-0 digital-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* White outline telemetry tag instead of red for contrast on red bg */}
        <div className="flex items-center gap-2 mb-16 select-none">
          <span className="w-8 h-[2px] bg-white inline-block"></span>
          <span className="font-mono text-xs text-white/90 tracking-widest uppercase font-bold">05 / TELEMETRY LINK</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: SVG dev illustration & details (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col items-start text-left select-text">
            
            <h3 className="text-3xl sm:text-4.5xl font-black tracking-tight mb-6">
              Start Your Project
            </h3>
            <p className="text-white/80 text-sm md:text-base leading-relaxed mb-8 max-w-md font-sans font-light">
              Connect directly to the cockpit. Send a message to initiate design, full-stack orchestration, or cloud deployment.
            </p>

            {/* In-house SVGs for digital/cloud developer dashboard outline */}
            <div className="w-full max-w-sm aspect-[12/10] mb-8 bg-black/25 rounded-md border border-white/10 p-6 relative overflow-hidden select-none">
              
              <svg viewBox="0 0 200 200" fill="none" className="w-full h-full stroke-white/20 stroke-1.5">
                {/* Developer dashboard panels */}
                <rect x="15" y="15" width="170" height="110" rx="6" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                
                {/* Cloud storage circle database icon */}
                <ellipse cx="100" cy="50" rx="35" ry="12" stroke="#FFFFFF" strokeWidth="2" />
                <ellipse cx="100" cy="65" rx="35" ry="12" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="65" y1="50" x2="65" y2="80" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="135" y1="50" x2="135" y2="80" stroke="#FFFFFF" strokeWidth="2" />
                <ellipse cx="100" cy="80" rx="35" ry="12" fill="rgba(232,0,45,0.4)" stroke="#E8002D" strokeWidth="2.5" />
                
                {/* Code syntax tags */}
                <path d="M 30 150 L 45 135 L 30 120" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 170 150 L 155 135 L 170 120" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="105" y1="120" x2="90" y2="150" stroke="#FFFFFF" strokeWidth="2.5" />

                {/* Grid speed waves */}
                <circle cx="100" cy="100" r="85" stroke="rgba(255,255,255,0.05)" />
                <circle cx="100" cy="100" r="5" fill="#E8002D" />
              </svg>

              {/* Live coordinates floating label */}
              <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/10 border border-white/20 text-[9px] font-mono text-white/90">
                <Sparkles size={10} className="animate-spin" />
                <span>ONLINE PORTFOLIO GATEWAY</span>
              </div>
            </div>

            {/* Direct contact channels with promoth's exact details */}
            <div className="flex flex-col gap-4 w-full">
              {/* Email channel */}
              <a
                href="mailto:promothpromoth851@gmail.com"
                className="flex items-center gap-4 p-4 rounded-sm bg-black/15 border border-white/10 hover:border-white/30 transition-all group"
              >
                <div className="w-11 h-11 rounded-sm bg-white/10 border border-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-all">
                  <Mail size={18} />
                </div>
                <div className="text-left">
                  <span className="block text-[8px] font-mono tracking-widest text-white/60 uppercase">EMAIL ME</span>
                  <span className="text-xs sm:text-sm font-bold font-mono tracking-tight text-white group-hover:text-stone-100 transition-colors">
                    promothpromoth851@gmail.com
                  </span>
                </div>
              </a>

              {/* Phone channel */}
              <a
                href="tel:+919361962544"
                className="flex items-center gap-4 p-4 rounded-sm bg-black/15 border border-white/10 hover:border-white/30 transition-all group"
              >
                <div className="w-11 h-11 rounded-sm bg-white/10 border border-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-all">
                  <Phone size={18} />
                </div>
                <div className="text-left">
                  <span className="block text-[8px] font-mono tracking-widest text-white/60 uppercase">CALL ME</span>
                  <span className="text-xs sm:text-sm font-bold font-mono tracking-tight text-white group-hover:text-stone-100 transition-colors">
                    +91 93619 62544
                  </span>
                </div>
              </a>
            </div>

          </div>

          {/* RIGHT COLUMN: Glassmorphism contact form (7 Columns) */}
          <div className="lg:col-span-7">
            <div className="rounded-md p-6 sm:p-8 lg:p-10 glass-effect-purple text-left shadow-[0_12px_45px_rgba(0,0,0,0.5)] border border-white/10">
              
              <h4 className="text-xl sm:text-2xl font-black text-white mb-6">
                Broadcast a Message
              </h4>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {/* First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-mono font-bold tracking-widest text-stone-300 uppercase mb-2">First Name</label>
                    <input
                      required
                      type="text"
                      name="firstName"
                      placeholder="Promoth"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full bg-black/45 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E8002D] focus:ring-1 focus:ring-ferrari/40 transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono font-bold tracking-widest text-stone-300 uppercase mb-2">Last Name</label>
                    <input
                      required
                      type="text"
                      name="lastName"
                      placeholder="R"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full bg-black/45 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E8002D] focus:ring-1 focus:ring-ferrari/40 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-mono font-bold tracking-widest text-stone-300 uppercase mb-2">Email Address</label>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="promothpromoth851@gmail.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-black/45 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E8002D] focus:ring-1 focus:ring-ferrari/40 transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono font-bold tracking-widest text-stone-300 uppercase mb-2">Phone Number</label>
                    <input
                      required
                      type="text"
                      name="phone"
                      placeholder="+91 93619 62544"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-black/45 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E8002D] focus:ring-1 focus:ring-ferrari/40 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[9px] font-mono font-bold tracking-widest text-stone-300 uppercase mb-2">Message</label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="Enter project description, technology scope, or message details here..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-black/45 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E8002D] focus:ring-1 focus:ring-ferrari/40 transition-all font-sans leading-relaxed resize-none"
                  />
                </div>

                {/* Submit button with red glow */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#E8002D] hover:bg-red-700 text-white font-mono text-xs font-bold tracking-widest uppercase px-6 py-4 rounded transition-all hover:shadow-[0_0_20px_#E8002D] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                >
                  <span className="font-bold tracking-widest">{isSubmitting ? "TRANSMITTING..." : "Send Message"}</span>
                  <Send size={14} className={isSubmitting ? "animate-ping" : ""} />
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
