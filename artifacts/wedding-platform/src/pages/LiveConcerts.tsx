import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "wouter";
import { useMeta } from "@/hooks/useMeta";
import { Sparkles, Music, MapPin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const FEATURES = [
  { title: "High-Energy Productions", description: "Stunning stage design, lighting and audio for live shows, concerts and festival events.", icon: Music },
  { title: "Artist & Technical Management", description: "Trusted coordination for performers, talent riders and backstage logistics.", icon: Sparkles },
  { title: "Audience Experiences", description: "Immersive guest journeys with VIP hospitality, branding and event activation.", icon: MapPin },
];

export default function LiveConcerts() {
  useMeta({ title: "Live Concerts | Book My Squad", description: "Premium live concert event planning with production expertise, technical coordination and guest hospitality." });

  const headRef = useScrollAnimation<HTMLDivElement>({ type: "fadeUp", duration: 1 });

  return (
    <div className="min-h-screen bg-[#080604] text-white font-sans">
      <Navbar />
      <main className="pt-32 pb-20">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.08),transparent_40%)] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div ref={headRef} className="max-w-4xl">
              <p className="font-cinzel text-[10px] tracking-[0.5em] text-primary/70 uppercase mb-4">✦ Live Concerts ✦</p>
              <div className="gold-line w-20 mb-6" />
              <h1 className="font-cormorant text-5xl md:text-7xl lg:text-8xl text-white font-light leading-[0.95] mb-6">
                Stage-Ready<br />
                <span className="text-primary italic font-semibold">Concert Experiences</span>
              </h1>
              <p className="font-manrope text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
                World-class production for live performances, artist showcases and immersive music experiences.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact-us">
                  <button className="px-7 py-3.5 bg-primary text-black font-cinzel font-bold text-[10px] tracking-[0.25em] uppercase hover:bg-primary/90 transition-all gold-glow">
                    Book Production
                  </button>
                </Link>
                <Link href="/events">
                  <button className="px-7 py-3.5 border border-white/20 text-white font-cinzel text-[10px] tracking-[0.25em] uppercase hover:border-primary/50 hover:text-primary transition-all">
                    Explore Events
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 md:px-12">
          <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass-card border border-white/10 p-8 rounded-2xl">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-cinzel text-2xl text-white mb-4">{feature.title}</h2>
                  <p className="font-manrope text-white/60 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
