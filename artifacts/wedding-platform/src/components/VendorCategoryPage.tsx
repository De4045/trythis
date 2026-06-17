import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, MapPin, Star, Phone, Lock, BadgeCheck, Search, ChevronDown, X } from "lucide-react";
import { useMeta } from "@/hooks/useMeta";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnquireModal } from "@/components/EnquireModal";
import { type Vendor } from "@/data/vendors";
import { useAuth } from "@/context/AuthContext";
import { useShortlist } from "@/context/ShortlistContext";
import { isVendorVerified } from "@/data/subscriptions";
import { useComparison } from "@/context/ComparisonContext";
import { type VendorLike } from "@/components/VendorDetailModal";

const BASE = import.meta.env.BASE_URL?.replace(/\/$/, "") || "";

const CATEGORY_IMAGES: Record<string, string[]> = {
  "WEDDING PLANNERS": [
    "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=1200&q=80",
    "https://images.unsplash.com/photo-1516245834210-c4c142787335?w=1200&q=80",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
  ],
  "PHOTOGRAPHER": [
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200&q=80",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80",
  ],
};

const SORT_OPTIONS = [
  { value: "rating", label: "Top Rated" },
  { value: "name", label: "Name A → Z" },
  { value: "city", label: "City A → Z" },
];

const PRICE_RANGES = [
  { value: "", label: "All budgets" },
  { value: "under50k", label: "Under ₹50,000" },
  { value: "50k-1.5L", label: "₹50k – ₹1.5L" },
  { value: "1.5L+", label: "Above ₹1.5L" },
];

const CATEGORY_PRICE: Record<string, number> = {
  "WEDDING PLANNERS": 150000,
  "PHOTOGRAPHER": 75000,
};

function normalizeCategory(raw: string): string {
  const s = (raw || "").trim().toUpperCase();
  if (s.includes("PLANNER")) return "WEDDING PLANNERS";
  if (s.includes("PHOTO BOOTH")) return "PHOTO BOOTH";
  if (s.includes("PHOTO") || s.includes("CINEMAT") || s.includes("VIDEOGRAPH") || s.includes("CAMERA TEAM")) return "PHOTOGRAPHER";
  return s || "";
}

function toTitleCase(s: string): string {
  return (s || "").trim().toLowerCase().split(/[\s_]+/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function getVendorImage(vendor: { image?: string; name?: string; company?: string }, category: string, idx: number) {
  if (vendor.image) return vendor.image;
  const pool = CATEGORY_IMAGES[category] ?? CATEGORY_IMAGES["PHOTOGRAPHER"];
  return pool[idx % pool.length];
}

function getStartingPrice(category: string) {
  return CATEGORY_PRICE[category] ? `Starts from ₹${(CATEGORY_PRICE[category] / 1000).toFixed(0)}k` : "Competitive quotes available";
}

export type VendorCategoryPageProps = {
  category: string;
  pageTitle: string;
  pageSubtitle: string;
  pageDescription: string;
  heroCtaLabel: string;
  heroCtaHref: string;
  heroAccent: string;
};

export function VendorCategoryPage({ category, pageTitle, pageSubtitle, pageDescription, heroCtaLabel, heroCtaHref, heroAccent }: VendorCategoryPageProps) {
  useMeta({ title: `${pageTitle} | Book My Squad`, description: pageDescription });

  const { user } = useAuth();
  const { has, toggle } = useShortlist();
  const comparison = useComparison();
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [enquireTarget, setEnquireTarget] = useState<{ name: string; category: string; city?: string } | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${BASE}/api/vendors?category=${encodeURIComponent(category)}`);
        const data = await response.json();
        if (!active) return;
        if (Array.isArray(data?.vendors)) {
          setVendors(data.vendors.map((vendor: Vendor) => ({ ...vendor, category: normalizeCategory(vendor.category) })));
        }
      } catch {
        if (active) setVendors([]);
      } finally {
        if (active) setIsLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [category]);

  const uniqueCities = useMemo(() => {
    const values = new Set<string>();
    vendors.forEach(v => {
      const city = (v.city || "").trim();
      if (city) values.add(toTitleCase(city));
    });
    return [...values].sort();
  }, [vendors]);

  const filteredVendors = useMemo(() => {
    const query = search.toLowerCase().trim();
    return vendors
      .filter(v => {
        const matchesSearch = !query || v.name.toLowerCase().includes(query) || (v.company || "").toLowerCase().includes(query) || (v.city || "").toLowerCase().includes(query);
        const matchesCity = !cityFilter || toTitleCase(v.city) === cityFilter;
        return matchesSearch && matchesCity;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "city") return (a.city || "").localeCompare(b.city || "");
        return (b.rating ?? 0) - (a.rating ?? 0);
      });
  }, [vendors, search, cityFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#080604] text-white font-sans">
      <Navbar />
      <main className="pt-32">
        <section className="relative overflow-hidden bg-[#0b0907] border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.12),transparent_55%)] pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20 lg:py-28">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
              <div className="max-w-2xl">
                <p className="font-cinzel text-[10px] tracking-[0.5em] text-primary/70 uppercase mb-4">✦ {pageTitle} ✦</p>
                <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
                  {pageSubtitle}
                </h1>
                <p className="font-manrope text-white/60 text-base md:text-lg leading-relaxed mb-10">
                  {pageDescription}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href={heroCtaHref}>
                    <button className="px-7 py-3.5 text-black font-cinzel font-bold text-[10px] tracking-[0.25em] uppercase transition-all"
                      style={{ backgroundColor: heroAccent }}>
                      {heroCtaLabel}
                    </button>
                  </Link>
                  <Link href="/vendors" className="px-7 py-3.5 border border-white/20 text-white font-cinzel text-[10px] tracking-[0.25em] uppercase hover:border-primary/50 hover:text-primary transition-all">
                    Browse all vendors
                  </Link>
                </div>
              </div>
              <div className="grid gap-4">
                {CATEGORY_IMAGES[category]?.slice(0, 3).map((src, idx) => (
                  <div key={idx} className="relative overflow-hidden rounded-3xl h-48 lg:h-36">
                    <img src={src} alt={`${category} hero ${idx + 1}`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#080604] border-b border-white/10 py-14 px-6 md:px-12">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 lg:items-center justify-between">
            <div>
              <p className="font-cinzel text-[10px] tracking-[0.45em] text-primary/60 uppercase mb-2">Featured professionals</p>
              <h2 className="font-cormorant text-4xl md:text-5xl">Premium {pageTitle} across India</h2>
              <p className="font-manrope text-white/60 max-w-2xl mt-3">Use the trusted Book My Squad network for category-leading vendors that are ready to plan, photograph or co-ordinate your next milestone.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="luxury-card p-6">
                <p className="font-cinzel text-[9px] text-white/40 uppercase tracking-[0.2em] mb-2">Category</p>
                <p className="font-cormorant text-2xl text-primary font-semibold">{pageTitle}</p>
              </div>
              <div className="luxury-card p-6">
                <p className="font-cinzel text-[9px] text-white/40 uppercase tracking-[0.2em] mb-2">Vendors</p>
                <p className="font-cormorant text-2xl font-semibold text-white">{vendors.length}</p>
              </div>
              <div className="luxury-card p-6">
                <p className="font-cinzel text-[9px] text-white/40 uppercase tracking-[0.2em] mb-2">Budget</p>
                <p className="font-cormorant text-2xl font-semibold text-white">{getStartingPrice(category)}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#080604] py-10 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
              <div className="space-y-2">
                <p className="font-cinzel text-[10px] tracking-[0.4em] text-primary/60 uppercase">Search the category</p>
                <h3 className="font-cormorant text-3xl">Find the perfect partner for your event.</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="relative w-full sm:w-72 bg-white/[0.04] border border-white/10 rounded-sm overflow-hidden">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search by vendor name or city"
                    className="w-full pl-10 pr-4 py-3 bg-transparent outline-none text-white text-sm placeholder:text-white/30"
                  />
                </div>
                <div className="relative w-full sm:w-52 bg-white/[0.04] border border-white/10 rounded-sm overflow-hidden">
                  <select value={cityFilter} onChange={e => setCityFilter(e.target.value)} className="w-full appearance-none bg-transparent pl-3 pr-10 py-3 text-white text-sm outline-none cursor-pointer">
                    <option value="" className="bg-[#0b0907]">All cities</option>
                    {uniqueCities.map(city => <option key={city} value={city} className="bg-[#0b0907]">{city}</option>)}
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                </div>
                <div className="relative w-full sm:w-48 bg-white/[0.04] border border-white/10 rounded-sm overflow-hidden">
                  <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="w-full appearance-none bg-transparent pl-3 pr-10 py-3 text-white text-sm outline-none cursor-pointer">
                    {SORT_OPTIONS.map(option => <option key={option.value} value={option.value} className="bg-[#0b0907]">{option.label}</option>)}
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {isLoading ? Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-80 bg-white/[0.03] border border-white/10 rounded-3xl animate-pulse" />
              )) : filteredVendors.length === 0 ? (
                <div className="col-span-full text-center py-20 bg-[#0d0a07] border border-white/10 rounded-3xl">
                  <p className="font-cormorant text-2xl text-white mb-3">No {pageTitle.toLowerCase()} match your search.</p>
                  <p className="font-manrope text-white/60">Try a different city or clear the search box to see more professionals.</p>
                </div>
              ) : filteredVendors.map((vendor, index) => {
                const image = getVendorImage(vendor, category, index);
                const cityLabel = vendor.city ? toTitleCase(vendor.city) : "Location not listed";
                const rating = vendor.rating ?? 0;
                const shortlistKey = `vendor-${vendor.name}-${vendor.city || ""}`;
                const isShortlisted = has(shortlistKey);

                return (
                  <motion.div key={`${vendor.name}-${index}`} whileHover={{ y: -4 }} className="group bg-[#0c0907] border border-white/10 rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
                    <div className="relative h-64 overflow-hidden">
                      <img src={image} alt={vendor.company || vendor.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <span className="absolute left-4 top-4 px-3 py-1 text-[10px] tracking-[0.22em] uppercase bg-black/70 border border-white/10 text-white">{category}</span>
                      {isVendorVerified(vendor.name) && (
                        <div className="absolute right-4 top-4 px-3 py-1 text-[10px] tracking-[0.22em] uppercase bg-primary/95 text-black flex items-center gap-2">
                          <BadgeCheck className="w-3 h-3" /> Verified
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col gap-4">
                      <div>
                        <h3 className="font-cormorant text-2xl font-semibold text-white leading-tight">{vendor.name}</h3>
                        {vendor.company && vendor.company !== vendor.name && (
                          <p className="font-manrope text-sm text-white/60 mt-2">{vendor.company}</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" />{cityLabel}</span>
                        {rating > 0 && <span className="flex items-center gap-2"><Star className="w-4 h-4 text-primary" />{rating}.0</span>}
                      </div>

                      <div className="grid gap-3">
                        <div className="rounded-2xl bg-white/[0.04] p-4 border border-white/10">
                          <p className="font-cinzel text-[9px] uppercase tracking-[0.2em] text-white/40 mb-2">Starting budget</p>
                          <p className="font-cormorant text-lg text-white">{getStartingPrice(category)}</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <button
                            onClick={() => toggle({ id: shortlistKey, type: "vendor", name: vendor.name, city: vendor.city, category })}
                            className={`flex-1 min-w-[120px] rounded-full border px-4 py-3 text-sm font-manrope transition ${isShortlisted ? "border-primary bg-primary/10 text-primary" : "border-white/10 text-white/70 hover:border-primary hover:text-primary"}`}
                          >
                            <Heart className="w-4 h-4" /> {isShortlisted ? "Saved" : "Save"}
                          </button>
                          <button
                            onClick={() => setEnquireTarget({ name: vendor.name, category, city: vendor.city })}
                            className="flex-1 min-w-[120px] rounded-full bg-primary text-black font-cinzel text-[11px] uppercase tracking-[0.2em] py-3 hover:bg-primary/90 transition-all"
                          >
                            Enquire Now
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-white/40">
                        <span>{user ? `Contact: ${vendor.contact || "Not available"}` : "Login to view contact details"}</span>
                        <Link href={user ? "/portal/profile" : "/login"} className="text-primary hover:text-white transition-colors">
                          {user ? "Member access" : "Login"}
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {enquireTarget && (
        <EnquireModal vendorName={enquireTarget.name} vendorCategory={enquireTarget.category} city={enquireTarget.city} onClose={() => setEnquireTarget(null)} />
      )}
    </div>
  );
}
