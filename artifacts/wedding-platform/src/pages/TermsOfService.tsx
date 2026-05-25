import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useMeta } from "@/hooks/useMeta";
import { motion } from "framer-motion";

const SECTIONS = [
  {
    tag: "Acceptance of Terms",
    heading: "Using Book My Squad means you accept these terms.",
    body: `By accessing or using the Book My Squad platform — whether as a couple planning a wedding, a vendor listing services, or a venue owner — you agree to be bound by these Terms & Conditions. If you do not agree, please discontinue use of our platform immediately.\n\nThese terms apply to all users of the platform including browsers, vendors, registered customers, and contributors of content.`,
  },
  {
    tag: "Platform Role",
    heading: "We are a marketplace, not a service provider.",
    body: `Book My Squad is an online marketplace that connects event planners, couples, and individuals with wedding vendors and venues. We do not ourselves provide photography, catering, decoration, or any other wedding services.\n\nWe are not a party to any agreements between customers and vendors. All bookings, service agreements, payments, and disputes are between the customer and the vendor directly. Book My Squad's role is to facilitate discovery and introductions.`,
  },
  {
    tag: "Vendor Obligations",
    heading: "Vendors must maintain accurate, professional listings.",
    body: `Vendors registered on Book My Squad agree to:\n\n• Maintain accurate, up-to-date portfolio information and pricing\n• Respond to customer enquiries within a reasonable time (ideally within 24 hours)\n• Honour pricing and availability shown on their profile at the time of enquiry\n• Conduct business with professionalism and in compliance with applicable Indian laws\n• Not engage in misrepresentation, fraud, or discriminatory practices\n• Provide proof of identity and business registration when requested\n\nBook My Squad reserves the right to remove any vendor listing that violates these obligations without prior notice.`,
  },
  {
    tag: "Customer Obligations",
    heading: "Customers must interact honestly and respectfully.",
    body: `Customers using Book My Squad agree to:\n\n• Provide accurate information when making enquiries or registering\n• Treat vendors and their staff with respect\n• Not submit fraudulent or misleading reviews\n• Not attempt to circumvent the platform to avoid service fees\n• Not use the platform for any illegal purpose\n\nAbuse of the platform — including harassment of vendors, fake accounts, or spamming — may result in permanent suspension.`,
  },
  {
    tag: "Bookings & Payments",
    heading: "Bookings and payments are managed between you and the vendor.",
    body: `When you enquire through Book My Squad, any booking confirmation, advance payment, cancellation terms, and final settlement are agreed directly between you and the vendor. Book My Squad does not process or hold payment on behalf of vendors or customers unless specifically stated in a feature.\n\nWe strongly recommend obtaining a written agreement and receipt for any payments made. Disputes arising from bookings must be resolved between the parties; Book My Squad may, at its discretion, mediate but is not obligated to do so.`,
  },
  {
    tag: "Reviews & Content",
    heading: "Reviews must be honest and based on real experiences.",
    body: `Users may submit reviews of vendors and venues. Reviews must be:\n\n• Based on genuine, first-hand experience\n• Factually accurate and not defamatory\n• Free from offensive or discriminatory language\n\nBook My Squad reserves the right to remove any review that violates these guidelines. Vendors may report suspicious or fraudulent reviews for investigation. We do not permit vendors to offer incentives in exchange for positive reviews.`,
  },
  {
    tag: "Intellectual Property",
    heading: "Our content and platform are protected by copyright.",
    body: `All content on Book My Squad — including design, text, graphics, logos, and software — is the property of Book My Squad or its licensors and is protected under Indian copyright law. You may not reproduce, distribute, or create derivative works without our express written permission.\n\nVendors retain ownership of portfolio images and content they upload. By uploading, they grant Book My Squad a non-exclusive, royalty-free licence to display that content on the platform for the purpose of facilitating bookings.`,
  },
  {
    tag: "Limitation of Liability",
    heading: "Our liability is limited to the extent permitted by law.",
    body: `To the fullest extent permitted under applicable law, Book My Squad shall not be liable for:\n\n• Any indirect, incidental, or consequential damages arising from use of the platform\n• The quality, safety, or legality of vendor services\n• Any loss arising from a vendor's failure to deliver services\n• Technical unavailability of the platform\n\nOur aggregate liability for any claim arising under these terms shall not exceed ₹10,000 or the amount paid to us (if any) in the 3 months preceding the claim, whichever is lower.`,
  },
  {
    tag: "Governing Law",
    heading: "These terms are governed by Indian law.",
    body: `These Terms & Conditions are governed by the laws of India. Any disputes arising under or in connection with these terms shall be subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.\n\nIf any provision of these terms is found to be unenforceable, that provision will be modified to the minimum extent necessary and the remainder of the terms will remain in full force.\n\nLast updated: May 2026. Continued use of our platform constitutes acceptance.`,
  },
];

export default function TermsOfService() {
  useMeta({
    title: "Terms & Conditions | Book My Squad",
    description: "Book My Squad terms and conditions covering vendor obligations, customer responsibilities, bookings, payments, intellectual property, and governing law.",
    keywords: "terms and conditions, wedding marketplace terms, booking policy, vendor obligations, India",
  });

  return (
    <div className="min-h-screen bg-[#050302] text-white font-sans">
      <Navbar />

      <main className="relative overflow-hidden pt-28 px-6 md:px-12 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,212,105,0.08),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,200,80,0.04),transparent_22%)] pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 mx-auto max-w-4xl text-center mb-16">
          <div className="absolute inset-x-0 top-0 h-24 blur-3xl bg-gradient-to-r from-[#f7dc8d]/30 via-transparent to-[#f7dc8d]/10 pointer-events-none" />
          <p className="relative font-cinzel text-[10px] tracking-[0.4em] uppercase text-primary/70 mb-4">✦ Terms & Conditions ✦</p>
          <h1 className="relative font-cormorant text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-6" style={{ textShadow: "0 0 32px rgba(255,205,95,0.14)" }}>
            Terms & Conditions
          </h1>
          <p className="font-manrope text-white/60 max-w-2xl mx-auto text-base leading-8">
            Clear, fair guidelines for everyone who uses Book My Squad — whether you're planning a wedding or showcasing your services.
          </p>
          <p className="font-manrope text-white/35 text-sm mt-3">Last updated: May 2026 · Effective immediately</p>
        </div>

        {/* Sections */}
        <div className="relative z-10 mx-auto max-w-3xl space-y-0">
          {SECTIONS.map((s, i) => (
            <motion.div
              key={s.tag}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.04 }}
              className="relative pt-12 pb-10 border-b border-white/8 last:border-0"
            >
              <div className="absolute top-0 left-0 w-16 h-px bg-gradient-to-r from-primary/80 to-transparent" />
              <div className="font-cinzel text-[9px] tracking-[0.4em] uppercase text-primary/60 mb-3">0{i + 1} · {s.tag}</div>
              <h2 className="font-cormorant text-2xl md:text-3xl text-white leading-snug mb-4" style={{ textShadow: "0 0 20px rgba(255,205,95,0.10)" }}>
                {s.heading}
              </h2>
              <p className="font-manrope text-sm md:text-base leading-8 text-white/60 whitespace-pre-line">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Contact */}
        <div className="relative z-10 mx-auto mt-16 max-w-3xl bg-white/[0.03] border border-white/10 rounded-2xl p-8 text-center">
          <p className="font-cinzel text-[10px] tracking-[0.35em] uppercase text-primary/70 mb-3">Legal Enquiries</p>
          <p className="font-cormorant text-2xl text-white mb-3">Questions about these Terms?</p>
          <p className="font-manrope text-sm text-white/55 leading-7">
            Email us at{" "}
            <a className="text-primary hover:text-[#ffe7a4] transition underline underline-offset-4" href="mailto:legal@bookmysquad.in">
              legal@bookmysquad.in
            </a>{" "}
            or reach our support team at{" "}
            <a className="text-primary hover:text-[#ffe7a4] transition underline underline-offset-4" href="mailto:support@bookmysquad.in">
              support@bookmysquad.in
            </a>.
            <br />Book My Squad · Mumbai, India
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
