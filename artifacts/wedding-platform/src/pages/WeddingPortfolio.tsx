import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "wouter";
import { useMeta } from "@/hooks/useMeta";
import { ArrowRight, Sparkles, MapPin, Heart } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const FEATURES = [
  { title: "Curated Wedding Portfolios", description: "Explore premium wedding setups across ballrooms, palaces, beaches and heritage estates.", icon: Sparkles },
  { title: "Luxury Vendor Pairings", description: "Connect with photographers, decorators, caterers and stylists trusted by luxury clientele.", icon: Heart },
  { title: "Destination Planning", description: "From Goa to Udaipur, we deliver seamless destination wedding experiences with local expertise.", icon: MapPin },
];

export default function WeddingPortfolio() {
  useMeta({ title: "Wedding Portfolio | Book My Squad", description: "Discover premium wedding portfolios from Book My Squad, crafted for luxury celebrations across India." });

  const headRef = useScrollAnimation<HTMLDivElement>({ type: "fadeUp", duration: 1 });

  return (
    <div className="min-h-screen bg-[#080604] text-white font-sans">
      <Navbar />
      <main className="pt-32 pb-20">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.08),transparent_40%)] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div ref={headRef} className="max-w-4xl">
              <p className="font-cinzel text-[10px] tracking-[0.5em] text-primary/70 uppercase mb-4">✦ Wedding Portfolio ✦</p>
              <div className="gold-line w-20 mb-6" />
              <h1 className="font-cormorant text-5xl md:text-7xl lg:text-8xl text-white font-light leading-[0.95] mb-6">
                Luxury Weddings <span className="text-primary italic font-semibold">Curated</span> for You
              </h1>
              <p className="font-manrope text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
                Step into storybook celebrations designed with regal venues, bespoke décor and flawless execution. Book My Squad brings the best of curated wedding experiences together.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/weddings">
                  <button className="px-7 py-3.5 bg-primary text-black font-cinzel font-bold text-[10px] tracking-[0.25em] uppercase hover:bg-primary/90 transition-all gold-glow">
                    View Weddings
                  </button>
                </Link>
                <Link href="/contact-us">
                  <button className="px-7 py-3.5 border border-white/20 text-white font-cinzel text-[10px] tracking-[0.25em] uppercase hover:border-primary/50 hover:text-primary transition-all">
                    Speak to an Expert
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

        <section className="py-20 px-6 md:px-12 bg-[#0a0806] border-t border-white/5">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-10">
              <p className="font-cinzel text-[10px] tracking-[0.4em] text-primary/70 uppercase mb-4">✦ Showcase ✦</p>
              <h2 className="font-cormorant text-4xl md:text-6xl text-white font-light leading-tight">
                Signature moments from our most elegant weddings
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { title: "Palace Vows", subtitle: "Udaipur Royal Wedding" },
                { title: "Elegant Ballroom", subtitle: "Mumbai Luxury Reception" },
                { title: "Coastal Ceremony", subtitle: "Goa Beachside Affair" },
              ].map((item) => (
                <div key={item.title} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 hover:border-primary/30 transition-all">
                  <div className="text-primary text-5xl mb-6">✦</div>
                  <h3 className="font-cinzel text-2xl text-white mb-3">{item.title}</h3>
                  <p className="font-manrope text-white/60 leading-relaxed mb-6">{item.subtitle}</p>
                  <Link href="/events" className="inline-flex items-center gap-2 text-primary text-sm uppercase tracking-[0.25em] font-semibold">
                    Explore More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
