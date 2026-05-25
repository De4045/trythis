import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useMeta } from "@/hooks/useMeta";
import { motion } from "framer-motion";

const SECTIONS = [
  {
    tag: "Information We Collect",
    heading: "We collect only what is necessary to serve you.",
    body: `When you register on Book My Squad, we collect your name, email address, phone number, and city. When you make an enquiry or booking, we may collect additional details such as your wedding date, budget range, and preferred vendor categories. For vendors, we additionally collect business details, GST information, and portfolio assets.\n\nWe do not collect sensitive personal data such as financial account numbers, Aadhaar numbers, or health information unless explicitly required and consented to.`,
  },
  {
    tag: "How We Use Your Data",
    heading: "Your data powers your personalised planning experience.",
    body: `We use the information we collect to:\n\n• Match you with relevant vendors and venues in your city\n• Send booking confirmations and event reminders\n• Provide customer support and respond to enquiries\n• Improve our platform through anonymised analytics\n• Send marketing communications (only with your explicit consent)\n• Comply with legal obligations under Indian law\n\nWe never use your personal data for automated decision-making that significantly affects you without human oversight.`,
  },
  {
    tag: "Data Sharing",
    heading: "We share your data only when necessary and with care.",
    body: `We share your personal information only in the following circumstances:\n\n• With vendors you enquire about or book — to facilitate your event planning\n• With our technology partners (hosting, analytics, email) under strict data processing agreements\n• With law enforcement or regulatory bodies if required by law\n• With your explicit consent for any other purpose\n\nWe do not sell your personal data to third parties. We do not share your information with advertisers for their independent marketing purposes.`,
  },
  {
    tag: "Cookies & Tracking",
    heading: "Cookies support a seamless, personalised journey.",
    body: `We use cookies and similar technologies for site performance, session management, and personalised preferences. Analytics cookies are processed anonymously. You can control cookie settings at any time via your browser.\n\nFor full details of the cookies we use and how to manage them, please read our Cookie Policy.`,
  },
  {
    tag: "Data Retention",
    heading: "We keep your data only as long as needed.",
    body: `We retain your personal data for as long as your account is active or as needed to provide you services. You may request deletion of your account and associated data at any time by contacting support@bookmysquad.in.\n\nWe may retain some data for up to 7 years for legal, tax, and compliance purposes as required under Indian law, even after account deletion.`,
  },
  {
    tag: "Your Rights",
    heading: "You have meaningful rights over your personal data.",
    body: `Under applicable Indian data protection law, you have the right to:\n\n• Access the personal data we hold about you\n• Correct inaccurate or incomplete information\n• Request deletion of your personal data (subject to legal obligations)\n• Object to certain types of processing\n• Withdraw consent for marketing communications at any time\n• Receive a copy of your data in a portable format\n\nTo exercise any of these rights, contact privacy@bookmysquad.in with your registered email address.`,
  },
  {
    tag: "Security",
    heading: "We protect your data with industry-standard security.",
    body: `We implement technical and organisational measures to protect your personal data against unauthorised access, disclosure, alteration, or destruction. These include HTTPS encryption, hashed password storage, access controls, and regular security reviews.\n\nHowever, no internet transmission is completely secure. If you believe your account has been compromised, contact us immediately at support@bookmysquad.in.`,
  },
  {
    tag: "Updates",
    heading: "We will notify you of significant policy changes.",
    body: `We may update this Privacy Policy periodically to reflect changes in our practices, technology, or legal requirements. When we make material changes, we will notify you via email or a prominent notice on our platform before the changes take effect.\n\nLast updated: May 2026. Effective immediately upon publication.`,
  },
];

export default function PrivacyPolicy() {
  useMeta({
    title: "Privacy Policy | Book My Squad",
    description: "Book My Squad privacy policy covering data collection, usage, sharing, cookies, data retention, your rights, and security practices.",
    keywords: "privacy policy, data protection, wedding marketplace privacy, PDPB, user rights, data security",
  });

  return (
    <div className="min-h-screen bg-[#050302] text-white font-sans">
      <Navbar />

      <main className="relative overflow-hidden pt-28 px-6 md:px-12 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,210,120,0.05),transparent_22%)] pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 mx-auto max-w-4xl text-center mb-16">
          <div className="absolute inset-x-0 top-0 h-24 blur-3xl bg-gradient-to-r from-[#f7dc8d]/30 via-transparent to-[#f7dc8d]/10 pointer-events-none" />
          <p className="relative font-cinzel text-[10px] tracking-[0.4em] uppercase text-primary/70 mb-4">✦ Privacy & Trust ✦</p>
          <h1 className="relative font-cormorant text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-6" style={{ textShadow: "0 0 32px rgba(255,205,95,0.14)" }}>
            Privacy Policy
          </h1>
          <p className="font-manrope text-white/60 max-w-2xl mx-auto text-base leading-8">
            We are committed to protecting your personal data and respecting your privacy. This policy explains how we collect, use, and safeguard your information.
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
          <p className="font-cinzel text-[10px] tracking-[0.35em] uppercase text-primary/70 mb-3">Privacy Enquiries</p>
          <p className="font-cormorant text-2xl text-white mb-3">Contact our Data Protection Officer</p>
          <p className="font-manrope text-sm text-white/55 leading-7">
            Email:{" "}
            <a className="text-primary hover:text-[#ffe7a4] transition underline underline-offset-4" href="mailto:privacy@bookmysquad.in">
              privacy@bookmysquad.in
            </a>{" "}
            · General support:{" "}
            <a className="text-primary hover:text-[#ffe7a4] transition underline underline-offset-4" href="mailto:support@bookmysquad.in">
              support@bookmysquad.in
            </a>
            <br />We aim to respond to all privacy-related requests within 30 days.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
