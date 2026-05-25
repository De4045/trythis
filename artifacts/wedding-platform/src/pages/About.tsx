import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "wouter";
import { useMeta } from "@/hooks/useMeta";
import { CheckCircle2, Users, MapPin, Star, Trophy, Heart } from "lucide-react";

const STATS = [
  { label: "Verified Vendors", value: "500+", icon: <CheckCircle2 className="w-5 h-5" /> },
  { label: "Cities Covered", value: "30+", icon: <MapPin className="w-5 h-5" /> },
  { label: "Couples Served", value: "2,000+", icon: <Heart className="w-5 h-5" /> },
  { label: "5-Star Reviews", value: "4,800+", icon: <Star className="w-5 h-5" /> },
];

const VALUES = [
  { title: "Trust First", desc: "Every vendor is KYC-verified. We only list professionals with a proven track record." },
  { title: "Curated Quality", desc: "We handpick vendors for craft, reliability and cultural fluency — not just availability." },
  { title: "Transparent Pricing", desc: "No hidden charges. Every quote is clear, every booking has a paper trail." },
  { title: "Couple-Centric", desc: "Your dream is our brief. We build tools that put couples in control." },
];

const TEAM = [
  { name: "Namrata Muralidharan", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80", bio: "Former wedding planner with 10+ years of experience. Namrata built BMS to solve the pain points she witnessed first-hand." },
  { name: "Rohit Sharma", role: "Head of Vendor Relations", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80", bio: "Ex-hospitality professional ensuring every vendor on the platform meets our quality standards." },
  { name: "Sneha Kapoor", role: "Head of Product", img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300&q=80", bio: "Product designer focused on making wedding planning feel effortless, not overwhelming." },
];

export default function About() {
  useMeta({
    title: "About Us | Book My Squad",
    description: "Learn about Book My Squad — India's premium wedding planning marketplace, founded to make every Indian wedding extraordinary.",
  });

  return (
    <div className="min-h-screen bg-[#080604] text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
          <p className="text-[#c9a96e] font-light tracking-[0.25em] uppercase text-xs mb-4">Our Story</p>
          <h1 className="font-cinzel text-5xl md:text-6xl text-white mb-6 leading-tight">
            We Believe Every Wedding<br />
            <span className="text-[#c9a96e]">Deserves to be Extraordinary</span>
          </h1>
          <p className="text-white/50 text-lg leading-relaxed">
            Book My Squad was born from one simple belief: finding the right wedding vendors shouldn't be stressful. We built the platform we wished had existed.
          </p>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-14 px-4 border-y border-white/5">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className="flex justify-center text-[#c9a96e] mb-2">{s.icon}</div>
              <p className="font-cinzel text-3xl text-white mb-1">{s.value}</p>
              <p className="text-white/40 text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80"
              alt="Namrata Muralidharan" className="rounded-2xl w-full object-cover aspect-[4/5]" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-[#c9a96e] font-light tracking-widest uppercase text-xs mb-3">Founder's Note</p>
            <h2 className="font-cinzel text-3xl text-white mb-5">A Wedding Planner Who Became a Platform Builder</h2>
            <div className="space-y-4 text-white/60 text-sm leading-relaxed">
              <p>
                After planning over 200 weddings across India, I kept seeing the same problem repeat itself: couples were overwhelmed, vendors were underserved, and the entire booking process was built on WhatsApp forwards and blind referrals.
              </p>
              <p>
                I started Book My Squad in 2024 with a simple goal — bring transparency, trust and technology to the most emotional purchase a family will ever make.
              </p>
              <p>
                Today, BMS connects thousands of couples with India's finest wedding professionals, from palace venues in Rajasthan to boutique photographers in Goa.
              </p>
            </div>
            <p className="mt-5 font-cormorant text-xl text-[#c9a96e] italic">— Namrata Muralidharan, Founder & CEO</p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-[#c9a96e] font-light tracking-widest uppercase text-xs mb-3">What We Stand For</p>
            <h2 className="font-cinzel text-3xl text-white">Our Values</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-5">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6">
                <Trophy className="w-5 h-5 text-[#c9a96e] mb-3" />
                <h3 className="font-cinzel text-white text-base mb-2">{v.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-[#c9a96e] font-light tracking-widest uppercase text-xs mb-3">The People Behind BMS</p>
            <h2 className="font-cinzel text-3xl text-white">Meet the Team</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {TEAM.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <img src={m.img} alt={m.name} className="w-full aspect-square object-cover object-top" />
                <div className="p-5">
                  <h3 className="font-cinzel text-white text-base">{m.name}</h3>
                  <p className="text-[#c9a96e] text-xs mb-2">{m.role}</p>
                  <p className="text-white/40 text-xs leading-relaxed">{m.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 border-t border-white/5">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto">
          <h2 className="font-cinzel text-3xl text-white mb-4">Ready to Plan Your Dream Wedding?</h2>
          <p className="text-white/50 text-sm mb-8">Browse 500+ verified vendors across 30+ cities in India.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/vendors" className="bg-[#c9a96e] hover:bg-[#b8935a] text-black font-medium rounded-lg px-6 py-3 text-sm transition-colors inline-block">Browse Vendors</Link>
            <Link href="/contact" className="border border-white/20 hover:border-[#c9a96e]/50 text-white rounded-lg px-6 py-3 text-sm transition-colors inline-block">Contact Us</Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
