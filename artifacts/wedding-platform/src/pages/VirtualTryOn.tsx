import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Sparkles, Camera, Shirt, Crown, Star, ChevronRight, Check } from "lucide-react";
import { useMeta } from "@/hooks/useMeta";

const CATEGORIES = [
  {
    id: "bridal-lehenga",
    label: "Bridal Lehenga",
    icon: <Crown className="w-5 h-5" />,
    items: [
      { id: "bl1", name: "Crimson Royal Lehenga", color: "#8B0000", price: "₹85,000–1,50,000", desc: "Heavy embroidery, zardozi work, silk dupatta" },
      { id: "bl2", name: "Ivory Pastel Dream", color: "#F5F0E8", price: "₹60,000–1,20,000", desc: "Floral hand-embroidery, light organza" },
      { id: "bl3", name: "Deep Magenta Royale", color: "#8B008B", price: "₹70,000–1,30,000", desc: "Velvet blouse, stone work, contrast dupatta" },
      { id: "bl4", name: "Sage Green Elegance", color: "#5A7A5A", price: "₹55,000–1,10,000", desc: "Matte silk, mirror accents, sheer sleeves" },
    ],
  },
  {
    id: "groom-sherwani",
    label: "Groom's Sherwani",
    icon: <Shirt className="w-5 h-5" />,
    items: [
      { id: "gs1", name: "Ivory Silk Sherwani", color: "#F8F4EC", price: "₹25,000–60,000", desc: "Minimal embroidery, classic cut, churidar" },
      { id: "gs2", name: "Midnight Blue Prince", color: "#191970", price: "₹30,000–70,000", desc: "Bandhgala style, gold buttons, brocade" },
      { id: "gs3", name: "Gold Brocade", color: "#B8860B", price: "₹35,000–80,000", desc: "Rich brocade fabric, antique gold zari" },
      { id: "gs4", name: "Charcoal Grey Modern", color: "#4A4A4A", price: "₹28,000–65,000", desc: "Contemporary cut, subtle embroidery" },
    ],
  },
  {
    id: "saree",
    label: "Bridal Saree",
    icon: <Star className="w-5 h-5" />,
    items: [
      { id: "s1", name: "Kanjivaram Red", color: "#9B1B30", price: "₹40,000–2,00,000", desc: "Pure silk, traditional motifs, gold border" },
      { id: "s2", name: "Banarasi Cream", color: "#EDE8DA", price: "₹35,000–1,50,000", desc: "Brocade weave, kadwa butis, meenakari" },
      { id: "s3", name: "Georgette Pink", color: "#D4869A", price: "₹20,000–80,000", desc: "Lightweight, sequin work, pre-stitched" },
      { id: "s4", name: "Midnight Teal Silk", color: "#007777", price: "₹30,000–1,20,000", desc: "Embroidered border, contrast blouse" },
    ],
  },
  {
    id: "accessories",
    label: "Jewellery & Accessories",
    icon: <Sparkles className="w-5 h-5" />,
    items: [
      { id: "a1", name: "Polki Necklace Set", color: "#C5A028", price: "₹50,000–3,00,000", desc: "Uncut diamonds, kundan setting, matching earrings" },
      { id: "a2", name: "Temple Jewellery", color: "#B8860B", price: "₹20,000–80,000", desc: "Gold-plated, rubies, traditional South Indian" },
      { id: "a3", name: "Maang Tikka & Passa", color: "#D4AF37", price: "₹10,000–50,000", desc: "Pearl drops, intricate filigree work" },
      { id: "a4", name: "Meenakari Choker", color: "#1A6B3A", price: "₹15,000–60,000", desc: "Rajasthani enamel, multi-coloured stones" },
    ],
  },
];

export default function VirtualTryOn() {
  useMeta({
    title: "Virtual Try-On | Book My Squad",
    description: "Visualise bridal outfits, sherwanis and jewellery for your wedding day.",
  });

  const [activeCat, setActiveCat] = useState(CATEGORIES[0].id);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [wishlist, setWishlist] = useState<string[]>([]);

  const cat = CATEGORIES.find(c => c.id === activeCat)!;

  const toggleWishlist = (id: string) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-[#080604] text-white">
      <Navbar />
      <div className="pt-28 pb-20 px-4 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-[#c9a96e] font-light tracking-[0.25em] uppercase text-xs mb-3">Wedding Tools</p>
          <h1 className="font-cinzel text-4xl md:text-5xl text-white mb-4">Virtual Try-On</h1>
          <p className="text-white/50 text-sm max-w-xl mx-auto">Explore bridal outfits, sherwanis and jewellery to visualise your perfect wedding look</p>
        </motion.div>

        {/* Coming soon banner */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="bg-[#c9a96e]/10 border border-[#c9a96e]/30 rounded-xl p-4 mb-8 flex items-center gap-3">
          <Camera className="w-5 h-5 text-[#c9a96e] shrink-0" />
          <p className="text-sm text-white/70">
            <span className="text-[#c9a96e] font-medium">AR Try-On launching soon!</span> — Upload your photo and virtually wear any outfit. Browse the full collection below and save your favourites.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setActiveCat(c.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm border transition-all ${activeCat === c.id ? "bg-[#c9a96e] text-black border-[#c9a96e]" : "border-white/10 text-white/60 hover:border-white/30"}`}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div key={activeCat} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {cat.items.map(item => {
              const isSelected = selected[activeCat] === item.id;
              const isWished = wishlist.includes(item.id);
              return (
                <motion.div key={item.id} whileHover={{ y: -4 }}
                  className={`bg-white/5 border rounded-xl overflow-hidden cursor-pointer transition-all ${isSelected ? "border-[#c9a96e]/60" : "border-white/10 hover:border-white/20"}`}
                  onClick={() => setSelected(prev => ({ ...prev, [activeCat]: item.id }))}>
                  <div className="h-40 flex items-center justify-center relative"
                    style={{ background: `linear-gradient(135deg, ${item.color}33, ${item.color}99)` }}>
                    <div className="w-16 h-16 rounded-full border-2 border-white/20" style={{ backgroundColor: item.color }} />
                    {isSelected && (
                      <div className="absolute top-3 right-3 bg-[#c9a96e] rounded-full p-1">
                        <Check className="w-3 h-3 text-black" />
                      </div>
                    )}
                    <button onClick={e => { e.stopPropagation(); toggleWishlist(item.id); }}
                      className="absolute top-3 left-3 text-white/40 hover:text-[#c9a96e] transition-colors">
                      <Star className={`w-4 h-4 ${isWished ? "fill-[#c9a96e] text-[#c9a96e]" : ""}`} />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-cinzel text-sm text-white mb-1">{item.name}</h3>
                    <p className="text-[#c9a96e] text-xs mb-2">{item.price}</p>
                    <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
                    <button className="mt-3 w-full flex items-center justify-center gap-1 text-xs text-[#c9a96e] hover:text-white border border-[#c9a96e]/30 hover:border-[#c9a96e] rounded-lg py-1.5 transition-colors">
                      View Vendors <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {Object.keys(selected).length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="mt-10 bg-white/5 border border-[#c9a96e]/20 rounded-xl p-6">
            <h3 className="font-cinzel text-[#c9a96e] text-lg mb-4">Your Selected Looks</h3>
            <div className="flex flex-wrap gap-3">
              {Object.entries(selected).map(([catId, itemId]) => {
                const c = CATEGORIES.find(c => c.id === catId);
                const item = c?.items.find(i => i.id === itemId);
                if (!item) return null;
                return (
                  <div key={catId} className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2 text-sm">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-white/70">{item.name}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
      <Footer />
    </div>
  );
}
