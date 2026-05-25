import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useMeta } from "@/hooks/useMeta";
import { motion } from "framer-motion";

const SECTIONS = [
  {
    tag: "Essential Cookies",
    heading: "Essential cookies keep the site working.",
    body: `These cookies are strictly necessary for the website to function and cannot be turned off. They are usually only set in response to actions made by you, such as logging in, filling in forms, or setting your privacy preferences. Examples include session tokens, CSRF protection tokens, and load-balancer cookies. Without these, the site cannot operate correctly.`,
  },
  {
    tag: "Analytics Cookies",
    heading: "Analytics help us improve your planning experience.",
    body: `We use analytics cookies to understand how visitors interact with our platform — which pages are visited most, how long users stay, and what searches they perform. This anonymous, aggregated data helps us build a better product. We use tools such as Google Analytics with IP anonymisation enabled. You can opt out of analytics cookies at any time via your browser settings or the cookie preference centre.`,
  },
  {
    tag: "Functional Cookies",
    heading: "Functional cookies remember your preferences.",
    body: `Functional cookies allow us to remember choices you have made — such as your preferred city, language, or whether you have dismissed certain notifications. They make your experience more personal and consistent across visits. Disabling these may mean some features do not work as expected, but the core site will continue to function.`,
  },
  {
    tag: "Third-Party Partners",
    heading: "Trusted partners may set their own cookies.",
    body: `Some pages on our platform embed third-party content or services — such as embedded maps, video players, or social sharing buttons. These third parties may set their own cookies on your device. We have no control over these cookies, and you should refer to the relevant third party's privacy and cookie policies. Third-party services we currently use include Google Maps, YouTube, and Facebook Pixel (for marketing attribution only).`,
  },
  {
    tag: "Marketing Cookies",
    heading: "Marketing cookies help us show relevant ads.",
    body: `With your consent, we may use marketing cookies to track your activity across websites so that we can deliver advertising that is more relevant to your wedding planning journey. These cookies are set by advertising networks with our permission. You can withdraw your consent for marketing cookies at any time without affecting your ability to use Book My Squad.`,
  },
  {
    tag: "Managing Cookies",
    heading: "You are always in control of your cookies.",
    body: `You can manage, disable, or delete cookies at any time through your browser settings. Most browsers allow you to block all cookies, block only third-party cookies, or clear cookies when you close your browser. Note that blocking all cookies may affect the functionality of Book My Squad. For specific browser guidance:\n\n• Chrome: Settings → Privacy and Security → Cookies\n• Safari: Preferences → Privacy\n• Firefox: Options → Privacy & Security\n• Edge: Settings → Privacy, Search and Services`,
  },
  {
    tag: "Updates",
    heading: "We update this policy as our practices evolve.",
    body: `We may update this Cookie Policy from time to time to reflect changes in our technology or legal obligations. The date of the most recent update will always be shown at the top of this page. We encourage you to review this policy periodically. Continued use of our platform after changes constitutes acceptance of the updated policy.\n\nLast updated: May 2026.`,
  },
];

export default function CookiePolicy() {
  useMeta({
    title: "Cookie Policy | Book My Squad",
    description: "Book My Squad cookie policy describing how we use essential, analytics, functional, and marketing cookies, and how you can manage them.",
    keywords: "cookie policy, tracking cookies, analytics cookies, user preferences, GDPR cookies",
  });

  return (
    <div className="min-h-screen bg-[#050302] text-white font-sans">
      <Navbar />

      <main className="relative overflow-hidden pt-28 px-6 md:px-12 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,210,110,0.07),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,190,70,0.04),transparent_22%)] pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 mx-auto max-w-4xl text-center mb-16">
          <div className="absolute inset-x-0 top-0 h-24 blur-3xl bg-gradient-to-r from-[#f7dc8d]/30 via-transparent to-[#f7dc8d]/10 pointer-events-none" />
          <p className="relative font-cinzel text-[10px] tracking-[0.4em] uppercase text-primary/70 mb-4">✦ Cookie Usage ✦</p>
          <h1 className="relative font-cormorant text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-6" style={{ textShadow: "0 0 32px rgba(255,205,95,0.14)" }}>
            Cookie Policy
          </h1>
          <p className="font-manrope text-white/60 max-w-2xl mx-auto text-base leading-8">
            We use cookies thoughtfully to keep your visit smooth, personalised, and secure. This policy explains what cookies we use, why, and how you can control them.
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
              transition={{ duration: 0.6, delay: i * 0.05 }}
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
          <p className="font-cinzel text-[10px] tracking-[0.35em] uppercase text-primary/70 mb-3">Questions?</p>
          <p className="font-cormorant text-2xl text-white mb-3">Contact our Privacy Team</p>
          <p className="font-manrope text-sm text-white/55 leading-7">
            For any queries about our use of cookies, email us at{" "}
            <a className="text-primary hover:text-[#ffe7a4] transition underline underline-offset-4" href="mailto:privacy@bookmysquad.in">
              privacy@bookmysquad.in
            </a>{" "}
            or write to us at support@bookmysquad.in. We aim to respond within 5 working days.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
