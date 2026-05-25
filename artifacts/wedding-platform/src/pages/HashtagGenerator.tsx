import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hash, Copy, Check, RefreshCw, Sparkles } from "lucide-react";
import { useMeta } from "@/hooks/useMeta";

function titleCase(s: string) {
  return s.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
}

function generateHashtags(bride: string, groom: string, date: string): string[] {
  const b = titleCase(bride.trim());
  const g = titleCase(groom.trim());
  if (!b || !g) return [];

  const year = date ? new Date(date).getFullYear().toString() : "2026";
  const combo = `${b}${g}`;
  const comboAlt = `${g}${b}`;

  const tags = [
    `#${combo}Wedding`,
    `#${comboAlt}Wedding`,
    `#${b}And${g}`,
    `#${g}WinsHeart`,
    `#${b}GetsHerPrince`,
    `#Mr${g}Mrs${b}`,
    `#Forever${combo}`,
    `#The${g}Family`,
    `#${b}Said${g}`,
    `#${combo}${year}`,
    `#${b}BecomesA${g}`,
    `#TwoBecomesOne${combo}`,
    `#${combo}ForeverAndAlways`,
    `#${g}StolesHerHeart`,
    `#${b}WalksDownTheAisle`,
    `#${combo}TieSTheKnot`,
    `#WeddingOf${combo}`,
    `#${b}${g}Shaadi`,
    `#${combo}Baraat`,
    `#${b}${g}Vivah`,
  ];

  const shuffled = tags.sort(() => Math.random() - 0.5);
  return shuffled;
}

export default function HashtagGenerator() {
  useMeta({
    title: "Wedding Hashtag Generator | Book My Squad",
    description: "Create the perfect personalised wedding hashtag for your big day.",
  });

  const [bride, setBride] = useState("");
  const [groom, setGroom] = useState("");
  const [date, setDate] = useState("");
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [allCopied, setAllCopied] = useState(false);

  const generate = useCallback(() => {
    setHashtags(generateHashtags(bride, groom, date));
  }, [bride, groom, date]);

  const regenerate = useCallback(() => {
    setHashtags(generateHashtags(bride, groom, date));
  }, [bride, groom, date]);

  const copyOne = (tag: string) => {
    navigator.clipboard.writeText(tag).then(() => {
      setCopied(tag);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const copyAll = () => {
    navigator.clipboard.writeText(hashtags.join(" ")).then(() => {
      setAllCopied(true);
      setTimeout(() => setAllCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-[#080604] text-white">
      <Navbar />
      <div className="pt-28 pb-20 px-4 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-[#c9a96e] font-light tracking-[0.25em] uppercase text-xs mb-3">Wedding Tools</p>
          <h1 className="font-cinzel text-4xl md:text-5xl text-white mb-4">Hashtag Generator</h1>
          <p className="text-white/50 text-sm">Create the perfect personalised hashtag for your shaadi</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div>
              <label className="text-xs text-white/40 mb-1.5 block uppercase tracking-wider">Bride's Name</label>
              <input value={bride} onChange={e => setBride(e.target.value)}
                placeholder="e.g. Priya"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/20 outline-none focus:border-[#c9a96e]/50" />
            </div>
            <div>
              <label className="text-xs text-white/40 mb-1.5 block uppercase tracking-wider">Groom's Name</label>
              <input value={groom} onChange={e => setGroom(e.target.value)}
                placeholder="e.g. Arjun"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/20 outline-none focus:border-[#c9a96e]/50" />
            </div>
            <div>
              <label className="text-xs text-white/40 mb-1.5 block uppercase tracking-wider">Wedding Date</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-[#c9a96e]/50" />
            </div>
          </div>
          <button onClick={generate} disabled={!bride.trim() || !groom.trim()}
            className="w-full flex items-center justify-center gap-2 bg-[#c9a96e] hover:bg-[#b8935a] disabled:opacity-40 disabled:cursor-not-allowed text-black font-medium rounded-lg py-3 text-sm transition-colors">
            <Sparkles className="w-4 h-4" />
            Generate Hashtags
          </button>
        </motion.div>

        <AnimatePresence>
          {hashtags.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-cinzel text-lg text-[#c9a96e]">Your Hashtags</h2>
                <div className="flex gap-2">
                  <button onClick={regenerate}
                    className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white border border-white/10 hover:border-white/30 rounded-lg px-3 py-1.5 transition-colors">
                    <RefreshCw className="w-3 h-3" /> Refresh
                  </button>
                  <button onClick={copyAll}
                    className="flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/20 text-white rounded-lg px-3 py-1.5 transition-colors">
                    {allCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    {allCopied ? "Copied!" : "Copy All"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {hashtags.map((tag, i) => (
                  <motion.div key={tag} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                    className="flex items-center justify-between bg-white/5 border border-white/10 hover:border-[#c9a96e]/30 rounded-xl px-4 py-3 group transition-colors">
                    <div className="flex items-center gap-3">
                      <Hash className="w-4 h-4 text-[#c9a96e] opacity-60" />
                      <span className="text-sm text-white font-medium">{tag}</span>
                    </div>
                    <button onClick={() => copyOne(tag)}
                      className="text-white/20 group-hover:text-white/60 hover:!text-[#c9a96e] transition-colors">
                      {copied === tag ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </motion.div>
                ))}
              </div>

              <p className="text-center text-white/20 text-xs mt-6">
                Tip: Use 3–5 hashtags across all your wedding events for maximum consistency
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
}
