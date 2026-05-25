import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Plus, Trash2, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useMeta } from "@/hooks/useMeta";

const STORAGE_KEY = "bms_budget";

interface Item {
  id: string;
  name: string;
  budgeted: number;
  actual: number;
}

interface Category {
  id: string;
  label: string;
  emoji: string;
  items: Item[];
}

const DEFAULT_CATEGORIES: Omit<Category, "items">[] = [
  { id: "venue", label: "Venue", emoji: "🏛" },
  { id: "catering", label: "Catering & Bar", emoji: "🍽" },
  { id: "photography", label: "Photography & Video", emoji: "📸" },
  { id: "decor", label: "Decor & Flowers", emoji: "💐" },
  { id: "music", label: "Music & Entertainment", emoji: "🎵" },
  { id: "attire", label: "Attire & Jewellery", emoji: "💍" },
  { id: "makeup", label: "Makeup & Hair", emoji: "💄" },
  { id: "invites", label: "Invitations & Stationery", emoji: "✉️" },
  { id: "transport", label: "Transport", emoji: "🚗" },
  { id: "honeymoon", label: "Honeymoon", emoji: "✈️" },
  { id: "misc", label: "Miscellaneous", emoji: "📦" },
];

function makeDefault(): Category[] {
  return DEFAULT_CATEGORIES.map(c => ({ ...c, items: [] }));
}

export default function BudgetCalculator() {
  useMeta({
    title: "Wedding Budget Calculator | Book My Squad",
    description: "Plan and track your wedding budget across all categories.",
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : makeDefault();
    } catch {
      return makeDefault();
    }
  });
  const [newItems, setNewItems] = useState<Record<string, { name: string; budgeted: string; actual: string }>>({});

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(categories)); } catch {}
  }, [categories]);

  const addItem = (catId: string) => {
    const ni = newItems[catId];
    if (!ni?.name?.trim()) return;
    setCategories(prev => prev.map(c => c.id !== catId ? c : {
      ...c,
      items: [...c.items, {
        id: crypto.randomUUID(),
        name: ni.name.trim(),
        budgeted: parseFloat(ni.budgeted) || 0,
        actual: parseFloat(ni.actual) || 0,
      }],
    }));
    setNewItems(prev => ({ ...prev, [catId]: { name: "", budgeted: "", actual: "" } }));
  };

  const removeItem = (catId: string, itemId: string) => {
    setCategories(prev => prev.map(c => c.id !== catId ? c : { ...c, items: c.items.filter(i => i.id !== itemId) }));
  };

  const updateItem = (catId: string, itemId: string, field: "actual" | "budgeted", val: string) => {
    setCategories(prev => prev.map(c => c.id !== catId ? c : {
      ...c,
      items: c.items.map(i => i.id !== itemId ? i : { ...i, [field]: parseFloat(val) || 0 }),
    }));
  };

  const totalBudgeted = categories.reduce((s, c) => s + c.items.reduce((a, i) => a + i.budgeted, 0), 0);
  const totalActual = categories.reduce((s, c) => s + c.items.reduce((a, i) => a + i.actual, 0), 0);
  const diff = totalBudgeted - totalActual;
  const pct = totalBudgeted > 0 ? Math.min(100, (totalActual / totalBudgeted) * 100) : 0;

  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-[#080604] text-white">
      <Navbar />
      <div className="pt-28 pb-20 px-4 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-[#c9a96e] font-light tracking-[0.25em] uppercase text-xs mb-3">Wedding Tools</p>
          <h1 className="font-cinzel text-4xl md:text-5xl text-white mb-4">Budget Calculator</h1>
          <p className="text-white/50 text-sm">Plan every rupee of your dream wedding</p>
        </motion.div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
            <p className="text-white/40 text-xs mb-1 uppercase tracking-wider">Total Budget</p>
            <p className="font-cinzel text-2xl text-[#c9a96e]">{fmt(totalBudgeted)}</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
            <p className="text-white/40 text-xs mb-1 uppercase tracking-wider">Spent So Far</p>
            <p className="font-cinzel text-2xl text-white">{fmt(totalActual)}</p>
          </div>
          <div className={`bg-white/5 border rounded-xl p-5 text-center ${diff >= 0 ? "border-emerald-500/30" : "border-red-500/30"}`}>
            <p className="text-white/40 text-xs mb-1 uppercase tracking-wider">{diff >= 0 ? "Remaining" : "Over Budget"}</p>
            <p className={`font-cinzel text-2xl flex items-center justify-center gap-1 ${diff >= 0 ? "text-emerald-400" : "text-red-400"}`}>
              {diff >= 0 ? <TrendingDown className="w-5 h-5" /> : <TrendingUp className="w-5 h-5" />}
              {fmt(Math.abs(diff))}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between text-xs text-white/40 mb-2">
            <span>Budget used</span><span>{pct.toFixed(1)}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full rounded-full ${pct > 100 ? "bg-red-500" : pct > 80 ? "bg-amber-500" : "bg-[#c9a96e]"}`} />
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-6">
          {categories.map(cat => {
            const catBudgeted = cat.items.reduce((a, i) => a + i.budgeted, 0);
            const catActual = cat.items.reduce((a, i) => a + i.actual, 0);
            const ni = newItems[cat.id] || { name: "", budgeted: "", actual: "" };
            return (
              <motion.div key={cat.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                  <h3 className="font-cinzel text-sm text-white">{cat.emoji} {cat.label}</h3>
                  <div className="flex gap-6 text-xs text-white/40">
                    <span>Budget: <span className="text-[#c9a96e]">{fmt(catBudgeted)}</span></span>
                    <span>Actual: <span className="text-white">{fmt(catActual)}</span></span>
                  </div>
                </div>

                {cat.items.length > 0 && (
                  <div className="divide-y divide-white/5">
                    {cat.items.map(item => (
                      <div key={item.id} className="flex items-center gap-3 px-5 py-3">
                        <span className="flex-1 text-sm text-white/80">{item.name}</span>
                        <input type="number" value={item.budgeted || ""}
                          onChange={e => updateItem(cat.id, item.id, "budgeted", e.target.value)}
                          className="w-24 bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-[#c9a96e] outline-none text-right"
                          placeholder="Budget" />
                        <input type="number" value={item.actual || ""}
                          onChange={e => updateItem(cat.id, item.id, "actual", e.target.value)}
                          className="w-24 bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-white outline-none text-right"
                          placeholder="Actual" />
                        <button onClick={() => removeItem(cat.id, item.id)} className="text-white/20 hover:text-red-400 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-2 px-5 py-3 border-t border-white/5">
                  <input placeholder="Add item…" value={ni.name}
                    onChange={e => setNewItems(p => ({ ...p, [cat.id]: { ...ni, name: e.target.value } }))}
                    onKeyDown={e => e.key === "Enter" && addItem(cat.id)}
                    className="flex-1 bg-transparent text-sm text-white placeholder-white/20 outline-none" />
                  <input type="number" placeholder="₹ Budget" value={ni.budgeted}
                    onChange={e => setNewItems(p => ({ ...p, [cat.id]: { ...ni, budgeted: e.target.value } }))}
                    className="w-20 bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-[#c9a96e] outline-none text-right" />
                  <input type="number" placeholder="₹ Actual" value={ni.actual}
                    onChange={e => setNewItems(p => ({ ...p, [cat.id]: { ...ni, actual: e.target.value } }))}
                    className="w-20 bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-white outline-none text-right" />
                  <button onClick={() => addItem(cat.id)} className="text-[#c9a96e] hover:text-white transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
}
