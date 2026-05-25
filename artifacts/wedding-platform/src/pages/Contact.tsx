import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useMeta } from "@/hooks/useMeta";
import { Mail, Phone, MapPin, Check, MessageSquare } from "lucide-react";

const BASE_URL = import.meta.env.BASE_URL?.replace(/\/$/, "") || "";

export default function Contact() {
  useMeta({
    title: "Contact Us | Book My Squad",
    description: "Get in touch with the Book My Squad team for vendor enquiries, partnerships or support.",
  });

  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  const CHANNELS = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Call Us",
      value: "+91 8796318282",
      sub: "Mon–Sat, 10am–7pm IST",
      href: "tel:+918796318282",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email Us",
      value: "hello@bookmysquad.in",
      sub: "Response within 24 hours",
      href: "mailto:hello@bookmysquad.in",
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      label: "WhatsApp",
      value: "+91 8796318282",
      sub: "Quick replies on WhatsApp",
      href: "https://wa.me/918796318282",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Headquarters",
      value: "India",
      sub: "Serving couples nationwide",
      href: null,
    },
  ];

  return (
    <div className="min-h-screen bg-[#080604] text-white">
      <Navbar />

      <section className="pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
            <p className="text-[#c9a96e] font-light tracking-[0.25em] uppercase text-xs mb-3">Get in Touch</p>
            <h1 className="font-cinzel text-4xl md:text-5xl text-white mb-4">Contact Us</h1>
            <p className="text-white/50 text-sm max-w-xl mx-auto">
              Have a question, a partnership idea, or need help planning your wedding? We'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center py-16">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mb-5">
                      <Check className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="font-cinzel text-xl text-white mb-2">Message Sent!</h3>
                    <p className="text-white/50 text-sm mb-6">We'll get back to you within 24 hours.</p>
                    <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                      className="text-sm text-[#c9a96e] hover:underline">Send another message</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-white/40 mb-1.5 block">Full Name *</label>
                        <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          placeholder="Priya Sharma"
                          className="w-full bg-white/5 border border-white/10 focus:border-[#c9a96e]/50 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/20 outline-none transition-colors" />
                      </div>
                      <div>
                        <label className="text-xs text-white/40 mb-1.5 block">Phone</label>
                        <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                          placeholder="+91 98765 43210"
                          className="w-full bg-white/5 border border-white/10 focus:border-[#c9a96e]/50 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/20 outline-none transition-colors" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Email *</label>
                      <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        placeholder="priya@example.com"
                        className="w-full bg-white/5 border border-white/10 focus:border-[#c9a96e]/50 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/20 outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Subject</label>
                      <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 focus:border-[#c9a96e]/50 rounded-lg px-4 py-2.5 text-sm text-white outline-none transition-colors">
                        <option value="">Select a topic…</option>
                        <option value="wedding-enquiry">Wedding Planning Enquiry</option>
                        <option value="vendor-listing">List My Business</option>
                        <option value="partnership">Partnership</option>
                        <option value="support">Support</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-white/40 mb-1.5 block">Message *</label>
                      <textarea required value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        placeholder="Tell us about your wedding date, city, and what you need help with…"
                        rows={5}
                        className="w-full bg-white/5 border border-white/10 focus:border-[#c9a96e]/50 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/20 outline-none transition-colors resize-none" />
                    </div>
                    <button type="submit" disabled={loading}
                      className="w-full bg-[#c9a96e] hover:bg-[#b8935a] disabled:opacity-70 text-black font-medium rounded-lg py-3 text-sm transition-colors">
                      {loading ? "Sending…" : "Send Message"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Contact Channels */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              {CHANNELS.map(ch => (
                <div key={ch.label} className={`bg-white/5 border border-white/10 rounded-xl p-5 flex items-start gap-4 ${ch.href ? "hover:border-[#c9a96e]/30 transition-colors" : ""}`}>
                  <div className="text-[#c9a96e] mt-0.5">{ch.icon}</div>
                  <div className="flex-1">
                    <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{ch.label}</p>
                    {ch.href ? (
                      <a href={ch.href} target={ch.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                        className="text-white hover:text-[#c9a96e] transition-colors font-medium text-sm block">{ch.value}</a>
                    ) : (
                      <p className="text-white font-medium text-sm">{ch.value}</p>
                    )}
                    <p className="text-white/30 text-xs mt-0.5">{ch.sub}</p>
                  </div>
                </div>
              ))}

              <div className="bg-[#c9a96e]/10 border border-[#c9a96e]/20 rounded-xl p-5">
                <p className="font-cinzel text-[#c9a96e] text-sm mb-2">For Urgent Wedding Help</p>
                <p className="text-white/50 text-xs leading-relaxed">
                  Planning a wedding within 3 months? Call us directly at <strong className="text-white">+91 8796318282</strong> for priority assistance. Our wedding concierge team will connect you with available premium vendors immediately.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
