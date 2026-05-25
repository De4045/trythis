import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Plus, Trash2, Download, Users, CheckCircle2, XCircle, Clock } from "lucide-react";
import { useMeta } from "@/hooks/useMeta";

const STORAGE_KEY = "bms_guestlist";

interface Guest {
  id: string;
  name: string;
  side: "bride" | "groom" | "mutual";
  rsvp: "confirmed" | "declined" | "pending";
  plusOne: boolean;
  phone: string;
  notes: string;
}

const EMPTY_GUEST: Omit<Guest, "id"> = {
  name: "",
  side: "mutual",
  rsvp: "pending",
  plusOne: false,
  phone: "",
  notes: "",
};

export default function GuestList() {
  useMeta({
    title: "Guest List Manager | Book My Squad",
    description: "Manage your wedding guest list — track RSVPs, plus-ones, and seating.",
  });

  const [guests, setGuests] = useState<Guest[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [form, setForm] = useState(EMPTY_GUEST);
  const [showForm, setShowForm] = useState(false);
  const [filterRsvp, setFilterRsvp] = useState<"all" | Guest["rsvp"]>("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(guests)); } catch {}
  }, [guests]);

  const addGuest = useCallback(() => {
    if (!form.name.trim()) return;
    setGuests(prev => [...prev, { ...form, id: crypto.randomUUID() }]);
    setForm(EMPTY_GUEST);
    setShowForm(false);
  }, [form]);

  const removeGuest = useCallback((id: string) => {
    setGuests(prev => prev.filter(g => g.id !== id));
  }, []);

  const updateRsvp = useCallback((id: string, rsvp: Guest["rsvp"]) => {
    setGuests(prev => prev.map(g => g.id === id ? { ...g, rsvp } : g));
  }, []);

  const filtered = guests.filter(g => {
    if (filterRsvp !== "all" && g.rsvp !== filterRsvp) return false;
    if (search && !g.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: guests.length + guests.filter(g => g.plusOne).length,
    confirmed: guests.filter(g => g.rsvp === "confirmed").length,
    declined: guests.filter(g => g.rsvp === "declined").length,
    pending: guests.filter(g => g.rsvp === "pending").length,
  };

  const downloadCSV = () => {
    const header = "Name,Side,RSVP,Plus One,Phone,Notes\n";
    const rows = guests.map(g =>
      `"${g.name}","${g.side}","${g.rsvp}","${g.plusOne ? "Yes" : "No"}","${g.phone}","${g.notes}"`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "wedding-guests.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const rsvpColor = (rsvp: Guest["rsvp"]) =>
    rsvp === "confirmed" ? "text-emerald-400" : rsvp === "declined" ? "text-red-400" : "text-amber-400";

  const rsvpIcon = (rsvp: Guest["rsvp"]) =>
    rsvp === "confirmed" ? <CheckCircle2 className="w-4 h-4" /> :
    rsvp === "declined" ? <XCircle className="w-4 h-4" /> :
    <Clock className="w-4 h-4" />;

  return (
    <div className="min-h-screen bg-[#080604] text-white">
      <Navbar />
      <div className="pt-28 pb-20 px-4 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-[#c9a96e] font-light tracking-[0.25em] uppercase text-xs mb-3">Wedding Tools</p>
          <h1 className="font-cinzel text-4xl md:text-5xl text-white mb-4">Guest List Manager</h1>
          <p className="text-white/50 text-sm">Track invitations, RSVPs & plus-ones in one place</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Guests", value: stats.total, icon: <Users className="w-5 h-5" />, color: "text-[#c9a96e]" },
            { label: "Confirmed", value: stats.confirmed, icon: <CheckCircle2 className="w-5 h-5" />, color: "text-emerald-400" },
            { label: "Declined", value: stats.declined, icon: <XCircle className="w-5 h-5" />, color: "text-red-400" },
            { label: "Pending", value: stats.pending, icon: <Clock className="w-5 h-5" />, color: "text-amber-400" },
          ].map(s => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
              <div className={`flex justify-center mb-2 ${s.color}`}>{s.icon}</div>
              <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-white/40 text-xs mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="text" placeholder="Search guests…" value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 min-w-[180px] bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-[#c9a96e]/50"
          />
          <select value={filterRsvp} onChange={e => setFilterRsvp(e.target.value as typeof filterRsvp)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none">
            <option value="all">All RSVPs</option>
            <option value="confirmed">Confirmed</option>
            <option value="declined">Declined</option>
            <option value="pending">Pending</option>
          </select>
          <button onClick={downloadCSV}
            className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-[#c9a96e]/50 rounded-lg px-4 py-2 text-sm text-white/70 hover:text-white transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button onClick={() => setShowForm(v => !v)}
            className="flex items-center gap-2 bg-[#c9a96e] hover:bg-[#b8935a] text-black font-medium rounded-lg px-4 py-2 text-sm transition-colors">
            <Plus className="w-4 h-4" /> Add Guest
          </button>
        </div>

        {/* Add Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-6">
              <div className="bg-white/5 border border-[#c9a96e]/30 rounded-xl p-6">
                <h3 className="font-cinzel text-lg text-[#c9a96e] mb-4">Add New Guest</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input placeholder="Full Name *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-[#c9a96e]/50" />
                  <select value={form.side} onChange={e => setForm(f => ({ ...f, side: e.target.value as Guest["side"] }))}
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none">
                    <option value="mutual">Mutual</option>
                    <option value="bride">Bride's Side</option>
                    <option value="groom">Groom's Side</option>
                  </select>
                  <input placeholder="Phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-[#c9a96e]/50" />
                  <input placeholder="Notes" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-[#c9a96e]/50 md:col-span-2" />
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.plusOne} onChange={e => setForm(f => ({ ...f, plusOne: e.target.checked }))}
                      className="accent-[#c9a96e]" />
                    <span className="text-sm text-white/70">Plus One</span>
                  </label>
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={addGuest} className="bg-[#c9a96e] hover:bg-[#b8935a] text-black font-medium rounded-lg px-5 py-2 text-sm transition-colors">Add Guest</button>
                  <button onClick={() => setShowForm(false)} className="bg-white/5 hover:bg-white/10 text-white/60 rounded-lg px-5 py-2 text-sm transition-colors">Cancel</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guest Table */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-white/30">
            <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>{guests.length === 0 ? "No guests yet. Add your first guest!" : "No guests match your filter."}</p>
          </div>
        ) : (
          <div className="space-y-2">
            <AnimatePresence>
              {filtered.map(g => (
                <motion.div key={g.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                  className="bg-white/5 border border-white/10 hover:border-white/20 rounded-xl px-5 py-4 flex flex-wrap items-center gap-4 transition-colors">
                  <div className="flex-1 min-w-[120px]">
                    <p className="font-medium text-white text-sm">{g.name}</p>
                    <p className="text-white/40 text-xs capitalize">{g.side}{g.plusOne ? " · +1" : ""}</p>
                  </div>
                  {g.phone && <p className="text-white/40 text-xs hidden md:block">{g.phone}</p>}
                  <div className="flex items-center gap-2">
                    {(["confirmed", "pending", "declined"] as Guest["rsvp"][]).map(r => (
                      <button key={r} onClick={() => updateRsvp(g.id, r)}
                        className={`text-xs px-3 py-1 rounded-full border transition-all capitalize
                          ${g.rsvp === r
                            ? r === "confirmed" ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                              : r === "declined" ? "bg-red-500/20 border-red-500/50 text-red-400"
                              : "bg-amber-500/20 border-amber-500/50 text-amber-400"
                            : "border-white/10 text-white/30 hover:border-white/30"}`}>
                        {r}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => removeGuest(g.id)} className="text-white/20 hover:text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
