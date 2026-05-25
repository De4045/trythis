import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useMeta } from "@/hooks/useMeta";
import { MapPin, Clock, ChevronDown, ChevronUp, ArrowRight, Briefcase } from "lucide-react";

const JOBS = [
  {
    id: "j1",
    title: "Senior Full-Stack Engineer",
    dept: "Engineering",
    location: "Remote (India)",
    type: "Full-time",
    desc: "Build and scale our wedding marketplace platform. You'll work across our React frontend and Node.js backend, shipping features used by thousands of couples each month.",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    id: "j2",
    title: "Vendor Relationship Manager",
    dept: "Operations",
    location: "Mumbai / Delhi",
    type: "Full-time",
    desc: "Own relationships with our top vendors across key cities. Help them succeed on the platform through training, performance reviews and exclusive growth programmes.",
    skills: ["Relationship Management", "Sales", "Wedding Industry Knowledge"],
  },
  {
    id: "j3",
    title: "Wedding Content Writer",
    dept: "Marketing",
    location: "Remote (India)",
    type: "Part-time / Contract",
    desc: "Write inspiring, SEO-optimised content about Indian weddings — from trend reports to city guides. You love weddings AND words.",
    skills: ["Content Writing", "SEO", "Hindi/English bilingual preferred"],
  },
  {
    id: "j4",
    title: "Product Designer (UI/UX)",
    dept: "Product",
    location: "Remote (India)",
    type: "Full-time",
    desc: "Design end-to-end experiences for couples, vendors and venue owners. You'll own flows from discovery to booking, balancing luxury aesthetics with practical usability.",
    skills: ["Figma", "User Research", "Mobile Design", "Design Systems"],
  },
  {
    id: "j5",
    title: "City Launch Manager — South India",
    dept: "Operations",
    location: "Chennai / Bengaluru",
    type: "Full-time",
    desc: "Lead our expansion into South Indian markets — onboarding vendors, building local partnerships and growing the BMS brand in Chennai, Bengaluru, Kochi and Hyderabad.",
    skills: ["City Operations", "Tamil / Kannada preferred", "Vendor Onboarding"],
  },
];

const PERKS = [
  { emoji: "🌴", title: "Remote-First", desc: "Work from anywhere in India. We meet in person quarterly." },
  { emoji: "💍", title: "Wedding Perks", desc: "Team members get free vendor introductions for their own weddings." },
  { emoji: "📚", title: "Learning Budget", desc: "₹30,000/year for courses, conferences and books." },
  { emoji: "🏥", title: "Health Coverage", desc: "Comprehensive health insurance for you and your family." },
  { emoji: "📈", title: "ESOPs", desc: "All full-time employees receive meaningful equity in BMS." },
  { emoji: "🎂", title: "Birthday Leave", desc: "Take your birthday off — no questions asked." },
];

export default function Careers() {
  useMeta({
    title: "Careers | Book My Squad",
    description: "Join the team building India's finest wedding planning platform. View open roles at Book My Squad.",
  });

  const [expanded, setExpanded] = useState<string | null>(null);
  const [applied, setApplied] = useState<string | null>(null);

  const toggle = (id: string) => setExpanded(prev => prev === id ? null : id);

  const apply = (id: string) => {
    setApplied(id);
    setTimeout(() => setApplied(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#080604] text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
          <p className="text-[#c9a96e] font-light tracking-[0.25em] uppercase text-xs mb-3">Join the Team</p>
          <h1 className="font-cinzel text-4xl md:text-5xl text-white mb-4">Help Build India's Most Loved Wedding Platform</h1>
          <p className="text-white/50 text-sm leading-relaxed max-w-xl mx-auto">
            We're a small, ambitious team working on a problem that matters — making every Indian wedding extraordinary. Come build with us.
          </p>
        </motion.div>
      </section>

      {/* Perks */}
      <section className="py-14 px-4 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-8">
            <h2 className="font-cinzel text-2xl text-white">Why Work at BMS?</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {PERKS.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-white/5 border border-white/10 rounded-xl p-5">
                <div className="text-2xl mb-2">{p.emoji}</div>
                <h3 className="font-cinzel text-sm text-white mb-1">{p.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <p className="text-[#c9a96e] font-light tracking-widest uppercase text-xs mb-3">We're Hiring</p>
            <h2 className="font-cinzel text-3xl text-white">Open Positions ({JOBS.length})</h2>
          </motion.div>

          <div className="space-y-3">
            {JOBS.map((job, i) => (
              <motion.div key={job.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className={`border rounded-xl overflow-hidden transition-colors ${expanded === job.id ? "border-[#c9a96e]/40 bg-white/5" : "border-white/10 bg-white/[0.03] hover:border-white/20"}`}>
                <button onClick={() => toggle(job.id)} className="w-full flex items-center gap-4 px-6 py-5 text-left">
                  <Briefcase className="w-4 h-4 text-[#c9a96e] shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-cinzel text-white text-sm mb-1">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 text-xs text-white/40">
                      <span className="text-[#c9a96e]/70">{job.dept}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
                    </div>
                  </div>
                  {expanded === job.id ? <ChevronUp className="w-4 h-4 text-white/30" /> : <ChevronDown className="w-4 h-4 text-white/30" />}
                </button>

                <AnimatePresence>
                  {expanded === job.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden">
                      <div className="px-6 pb-6 border-t border-white/5 pt-4">
                        <p className="text-white/60 text-sm leading-relaxed mb-4">{job.desc}</p>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {job.skills.map(s => (
                            <span key={s} className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 text-white/50">{s}</span>
                          ))}
                        </div>
                        <button onClick={() => apply(job.id)}
                          className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all
                            ${applied === job.id ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400" : "bg-[#c9a96e] hover:bg-[#b8935a] text-black"}`}>
                          {applied === job.id ? "✓ Application Sent!" : <>Apply Now <ArrowRight className="w-4 h-4" /></>}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* No Role Match */}
      <section className="py-14 px-4 border-t border-white/5">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center">
          <h3 className="font-cinzel text-xl text-white mb-3">Don't See the Right Role?</h3>
          <p className="text-white/50 text-sm mb-6">
            We're always looking for exceptional people. Send your CV and a short note to&nbsp;
            <a href="mailto:careers@bookmysquad.in" className="text-[#c9a96e] hover:underline">careers@bookmysquad.in</a>
          </p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
