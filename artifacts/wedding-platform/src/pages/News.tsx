import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "wouter";
import { useMeta } from "@/hooks/useMeta";
import { Calendar, ArrowRight } from "lucide-react";

const BASE_URL = import.meta.env.BASE_URL?.replace(/\/$/, "") || "";

const ARTICLES = [
  {
    id: "1",
    category: "Press Release",
    title: "Book My Squad Reaches 500 Verified Vendors Across 30 Indian Cities",
    date: "May 2026",
    excerpt: "India's fastest-growing wedding platform announces a major milestone — 500 KYC-verified wedding professionals now listed across Tier 1 and Tier 2 cities.",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    readTime: "3 min read",
  },
  {
    id: "2",
    category: "Industry",
    title: "How Technology is Transforming the ₹1 Lakh Crore Indian Wedding Industry",
    date: "April 2026",
    excerpt: "From AI chatbots to virtual try-ons, the Indian wedding industry is undergoing a tech revolution — and platforms like Book My Squad are leading the charge.",
    img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
    readTime: "6 min read",
  },
  {
    id: "3",
    category: "Feature",
    title: "The Rise of Destination Weddings in Tier 2 Cities: Udaipur, Jaisalmer & Beyond",
    date: "March 2026",
    excerpt: "Palace venues and heritage properties in smaller cities are now booking out months in advance as Indian couples seek unique backdrops for their big day.",
    img: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
    readTime: "5 min read",
  },
  {
    id: "4",
    category: "Press Release",
    title: "Book My Squad Launches AI Wedding Assistant — Your 24/7 Wedding Planning Companion",
    date: "February 2026",
    excerpt: "Our new AI chatbot helps couples plan everything from vendor shortlisting to budget allocation, available around the clock in English and Hindi.",
    img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
    readTime: "4 min read",
  },
  {
    id: "5",
    category: "Trends",
    title: "2026 Wedding Trends: What India's Top Planners Are Predicting",
    date: "January 2026",
    excerpt: "From micro weddings to multi-day celebrations, India's leading planners share what couples are booking — and what's fading out.",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    readTime: "7 min read",
  },
  {
    id: "6",
    category: "Feature",
    title: "Namrata Muralidharan: From Wedding Planner to Platform Founder",
    date: "December 2025",
    excerpt: "The story of how 200+ weddings planned by hand led to the creation of Book My Squad — an interview with the founder.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
    readTime: "8 min read",
  },
];

const CATEGORIES = ["All", "Press Release", "Industry", "Feature", "Trends"];

export default function News() {
  useMeta({
    title: "News & Press | Book My Squad",
    description: "Latest news, press releases and industry insights from Book My Squad.",
  });

  const [active, setActive] = useState("All");

  const filtered = active === "All" ? ARTICLES : ARTICLES.filter(a => a.category === active);
  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-[#080604] text-white">
      <Navbar />

      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <p className="text-[#c9a96e] font-light tracking-[0.25em] uppercase text-xs mb-3">Media & Press</p>
            <h1 className="font-cinzel text-4xl md:text-5xl text-white mb-4">News & Stories</h1>
            <p className="text-white/50 text-sm">Latest updates from the Book My Squad team</p>
          </motion.div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setActive(c)}
                className={`px-4 py-1.5 rounded-full text-sm border transition-all ${active === c ? "bg-[#c9a96e] text-black border-[#c9a96e]" : "border-white/10 text-white/50 hover:border-white/30"}`}>
                {c}
              </button>
            ))}
          </div>

          {/* Featured Article */}
          {featured && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-2 gap-8 mb-10 bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <img src={featured.img} alt={featured.title} className="w-full h-64 md:h-full object-cover" />
              <div className="p-8 flex flex-col justify-center">
                <span className="text-[#c9a96e] text-xs uppercase tracking-widest mb-3">{featured.category}</span>
                <h2 className="font-cinzel text-2xl text-white mb-4 leading-snug">{featured.title}</h2>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-white/30 text-xs">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {featured.date}</span>
                  <span>{featured.readTime}</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Article Grid */}
          <div className="grid md:grid-cols-3 gap-5">
            {rest.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white/5 border border-white/10 hover:border-white/20 rounded-xl overflow-hidden group transition-colors cursor-pointer">
                <div className="overflow-hidden">
                  <img src={a.img} alt={a.title}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <span className="text-[#c9a96e] text-xs uppercase tracking-widest">{a.category}</span>
                  <h3 className="font-cinzel text-sm text-white mt-2 mb-2 leading-snug line-clamp-2">{a.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed line-clamp-2 mb-3">{a.excerpt}</p>
                  <div className="flex items-center justify-between text-white/25 text-xs">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {a.date}</span>
                    <span className="flex items-center gap-1 text-[#c9a96e] group-hover:gap-2 transition-all">Read <ArrowRight className="w-3 h-3" /></span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit */}
      <section className="py-14 px-4 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="font-cinzel text-2xl text-white mb-3">Media Enquiries</h3>
            <p className="text-white/50 text-sm mb-6">For press, media kit requests or interview scheduling, reach us at <a href="mailto:press@bookmysquad.in" className="text-[#c9a96e] hover:underline">press@bookmysquad.in</a></p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[#c9a96e] hover:bg-[#b8935a] text-black font-medium rounded-lg px-6 py-3 text-sm transition-colors">
              Contact Press Team <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
