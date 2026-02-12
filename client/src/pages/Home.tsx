import React, { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, Crosshair, LockKeyhole, Radar, ShieldAlert, Play, X, Target, Image as ImageIcon, Truck } from "lucide-react";
import { TacticalShell } from "@/components/TacticalShell";
import { TornDivider } from "@/components/TornDivider";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import heroImg from "@assets/indian-army-artillery-squad-l39ux0l754fych6v_1770871732932.jpg";
import textBgImg from "@assets/image_1770876278398.png";
import { cn } from "@/lib/utils";

export default function Home() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <TacticalShell variant="hero">
      <Seo
        title="Operation Sindoor — Mission Command"
        description="A tactical mission platform for coordination, situational awareness, and secure command access."
      />
      <section
        className={cn(
          "relative h-screen",
          "flex items-stretch",
          "overflow-hidden",
        )}
        data-testid="hero"
      >
        {/* Background */}
        <div className="absolute inset-0" aria-hidden="true">
          {!showVideo ? (
            <>
              <img
                src={heroImg}
                alt=""
                className="h-full w-full object-cover object-center scale-[1.02]"
              />
              {/* Tactical overlay: dark wash + vignette + green tint */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/85 dark:from-black/82 dark:via-black/55 dark:to-black/90" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,164,109,0.14)_0%,rgba(0,0,0,0.0)_35%,rgba(0,0,0,0.55)_70%,rgba(0,0,0,0.85)_100%)]" />
              <div className="absolute inset-0 tactical-grid opacity-25" />
              <div className="absolute inset-0 noise-overlay" />
            </>
          ) : (
            <div className="absolute inset-0 bg-black overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%]">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/hT-hQZCl6Og?autoplay=1&rel=0&controls=0&modestbranding=1&iv_load_policy=3&showinfo=0"
                  title="Operation Sindoor Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <Button 
                onClick={() => setShowVideo(false)}
                className="absolute top-24 right-4 z-50 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 h-10 w-10"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>
          )}
        </div>

        {/* Content */}
        {!showVideo && (
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="space-y-0 mb-8">
                  <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-[0.2em] text-white uppercase font-sans font-bold text-center leading-[0.8] flex flex-col items-center">
                    <span className="block opacity-90">YOUR REAL</span>
                    <span className="block text-[#D4AF37] mt-2">HERO</span>
                  </h1>
                </div>
                
                <div className="relative mt-4">
                  <Button 
                    onClick={() => setShowVideo(true)}
                    size="icon" 
                    className="w-24 h-24 rounded-full bg-[#D4AF37] hover:bg-[#B8860B] text-black transition-all hover:scale-110 active:scale-95 shadow-[0_0_50px_rgba(212,175,55,0.3)] group"
                  >
                    <Play className="w-10 h-10 fill-current ml-1 transition-transform group-hover:scale-110" />
                  </Button>
                  {/* Decorative pulse effect */}
                  <div className="absolute inset-0 w-24 h-24 rounded-full border-2 border-[#D4AF37] animate-ping opacity-20 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* About Section (Replacing Gallery) */}
      <section id="about-operation" className="py-24 bg-black relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-sm font-bold tracking-[0.4em] text-[#D4AF37] uppercase">The Rationale</h2>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">About Operation Sindoor</h3>
              </div>
              <p className="text-xl text-white/80 leading-relaxed font-light">
                Operation Sindoor is a strategic response to emerging tactical requirements in high-altitude terrain. It represents the pinnacle of modern mission coordination and asset management.
              </p>
              <div className="space-y-6">
                <div className="p-6 bg-white/5 border-l-4 border-[#D4AF37]">
                  <h4 className="text-[#D4AF37] font-bold uppercase text-xs tracking-widest mb-2">Why this operation?</h4>
                  <p className="text-white/60">
                    To establish a foolproof digital perimeter and ensure seamless communication across contested regions where traditional infrastructure fails. This operation focuses on threat neutralization through superior data intelligence.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] bg-white/5 border border-white/10 p-8 flex flex-col justify-end group hover:bg-[#D4AF37]/5 transition-colors">
                <Radar className="w-12 h-12 text-[#D4AF37] mb-6" />
                <div className="text-white font-bold uppercase tracking-widest text-sm">Surveillance</div>
              </div>
              <div className="aspect-[4/5] bg-white/5 border border-white/10 p-8 flex flex-col justify-end group hover:bg-[#D4AF37]/5 transition-colors">
                <ShieldAlert className="w-12 h-12 text-[#D4AF37] mb-6" />
                <div className="text-white font-bold uppercase tracking-widest text-sm">Protection</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logistics Section */}
      <section id="logistics" className="py-24 bg-[#0a0a0a] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="max-w-3xl mx-auto text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-[0.4em] text-[#D4AF37] uppercase">Supply Chain</h2>
              <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">Tactical Logistics</h3>
              <p className="text-white/60">Global supply network ensuring that critical equipment reaches the front line without delay. Reliability is our primary directive.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Deployment", icon: Truck },
                { label: "Inventory", icon: ShieldAlert },
                { label: "Resupply", icon: Radar },
                { label: "Maintenance", icon: Crosshair }
              ].map((item, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="w-16 h-16 mx-auto bg-white/5 border border-white/10 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em]">{item.label}</div>
                </div>
              ))}
            </div>
           </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-[0.4em] text-[#D4AF37] uppercase">Connect</h2>
              <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">Establish Communication</h3>
              <p className="text-white/60">Ready to join the mission or require tactical support? Reach out to our command center.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8">
              <div className="p-6 border border-white/5 bg-white/[0.02] space-y-2">
                <div className="text-[#D4AF37] font-bold uppercase text-xs tracking-widest">Base HQ</div>
                <div className="text-white font-medium">New Delhi, India</div>
              </div>
              <div className="p-6 border border-white/5 bg-white/[0.02] space-y-2">
                <div className="text-[#D4AF37] font-bold uppercase text-xs tracking-widest">Secure Line</div>
                <div className="text-white font-medium">+91 (11) 2301-XXXX</div>
              </div>
              <div className="p-6 border border-white/5 bg-white/[0.02] space-y-2">
                <div className="text-[#D4AF37] font-bold uppercase text-xs tracking-widest">Comm Link</div>
                <div className="text-white font-medium">hq@opsindoor.mil</div>
              </div>
            </div>

            <Button asChild size="lg" className="bg-[#D4AF37] hover:bg-[#B8860B] text-black font-bold h-14 px-12 rounded-none tracking-widest uppercase">
              <Link href="/login">Sign In to Command</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Objectives Section */}
      <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute inset-0 tactical-grid opacity-5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-sm font-bold tracking-[0.4em] text-[#D4AF37] uppercase mb-2">Phase I</h2>
            <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">Mission Objectives</h3>
            <div className="w-20 h-1 bg-[#D4AF37] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
              <Radar className="w-10 h-10 text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-white uppercase mb-4">Border Surveillance</h4>
              <p className="text-white/60 leading-relaxed">
                Advanced electronic monitoring systems providing 24/7 situational awareness across hostile terrain.
              </p>
            </div>
            
            <div className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
              <ShieldAlert className="w-10 h-10 text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-white uppercase mb-4">Rapid Response</h4>
              <p className="text-white/60 leading-relaxed">
                Coordinated deployment protocols designed for immediate counter-measures and threat neutralization.
              </p>
            </div>

            <div className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
              <Crosshair className="w-10 h-10 text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-white uppercase mb-4">Precision Command</h4>
              <p className="text-white/60 leading-relaxed">
                Secure link infrastructure ensuring zero-latency data transmission between field units and HQ.
              </p>
            </div>
          </div>
        </div>
      </section>
    </TacticalShell>
  );
}
