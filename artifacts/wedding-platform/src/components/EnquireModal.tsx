import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle2 } from "lucide-react";

interface Props {
  vendorName: string;
  vendorCategory?: string;
  city?: string;
  onClose: () => void;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function EnquireModal({ vendorName, vendorCategory, city, onClose }: Props) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", eventDate: "", message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);
  const [error, setError]           = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.phone) {
      setError("Name, email and phone are required.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${BASE}/api/enquiry/vendor`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:           form.name,
          email:          form.email,
          phone:          form.phone,
          vendorName,
          vendorCategory: vendorCategory ?? "",
          eventDate:      form.eventDate,
          city:           city ?? "",
          message:        form.message,
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error((d as { error?: string }).error ?? "Something went wrong");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={e => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="w-full max-w-md bg-[#100d08] border border-primary/30 shadow-[0_20px_80px_rgba(0,0,0,0.7)] relative"
        >
          {/* Gold top bar */}
          <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-primary to-transparent" />

          <div className="p-7">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="font-cinzel text-[9px] tracking-[0.35em] text-primary/70 uppercase mb-1">Enquiry Form</p>
                <h2 className="font-cormorant text-2xl text-white font-semibold leading-tight">
                  Enquire About<br />
                  <span className="text-primary italic">{vendorName}</span>
                </h2>
              </div>
              <button onClick={onClose} className="text-white/30 hover:text-white/70 transition-colors mt-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-8 text-center"
              >
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-cinzel text-white text-lg mb-2">Enquiry Sent!</h3>
                <p className="font-manrope text-white/50 text-sm">
                  We've received your enquiry for <span className="text-primary">{vendorName}</span>.<br />
                  Our team will reach out within 24 hours.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 bg-primary text-black font-cinzel text-[10px] tracking-[0.25em] uppercase hover:bg-primary/90 transition-colors"
                >
                  Close
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="font-cinzel text-[8px] tracking-[0.2em] text-white/40 uppercase block mb-1.5">Your Name *</label>
                    <input
                      value={form.name} onChange={set("name")} placeholder="Full name"
                      className="w-full bg-white/[0.04] border border-white/10 px-3 py-2.5 text-white text-sm font-manrope placeholder:text-white/25 focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-cinzel text-[8px] tracking-[0.2em] text-white/40 uppercase block mb-1.5">Email *</label>
                    <input
                      type="email" value={form.email} onChange={set("email")} placeholder="you@email.com"
                      className="w-full bg-white/[0.04] border border-white/10 px-3 py-2.5 text-white text-sm font-manrope placeholder:text-white/25 focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-cinzel text-[8px] tracking-[0.2em] text-white/40 uppercase block mb-1.5">Phone *</label>
                    <input
                      type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-white/[0.04] border border-white/10 px-3 py-2.5 text-white text-sm font-manrope placeholder:text-white/25 focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="font-cinzel text-[8px] tracking-[0.2em] text-white/40 uppercase block mb-1.5">Event Date</label>
                    <input
                      type="date" value={form.eventDate} onChange={set("eventDate")}
                      className="w-full bg-white/[0.04] border border-white/10 px-3 py-2.5 text-white text-sm font-manrope focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all [color-scheme:dark]"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="font-cinzel text-[8px] tracking-[0.2em] text-white/40 uppercase block mb-1.5">Message</label>
                    <textarea
                      value={form.message} onChange={set("message")} rows={3}
                      placeholder="Tell us about your event, requirements or any questions…"
                      className="w-full bg-white/[0.04] border border-white/10 px-3 py-2.5 text-white text-sm font-manrope placeholder:text-white/25 focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <p className="font-manrope text-xs text-red-400/90 bg-red-500/10 border border-red-500/20 px-3 py-2">{error}</p>
                )}

                <button
                  type="submit" disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-black font-cinzel text-[10px] tracking-[0.25em] uppercase hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Sending…
                    </span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Send Enquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
