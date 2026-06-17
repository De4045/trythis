import { useState, useMemo } from "react";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { User, Lock, Eye, EyeOff, ArrowLeft, CheckCircle, Mail, FileText, ExternalLink, AlertCircle } from "lucide-react";
import { FaFacebook, FaGoogle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import bmsLogo from "@assets/bms_logo_new.png";
import { useAuth } from "@/context/AuthContext";
import { useGoogleLogin } from "@react-oauth/google";

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  exit: { opacity: 0, y: -24, transition: { duration: 0.35 } },
};

const fieldVariants = {
  initial: { opacity: 0, height: 0, marginBottom: 0 },
  animate: { opacity: 1, height: "auto", marginBottom: 16, transition: { duration: 0.35 } },
  exit: { opacity: 0, height: 0, marginBottom: 0, transition: { duration: 0.25 } },
};

function FloatingInput({
  id, label, type = "text", placeholder, value, onChange, required = false,
  icon: Icon, rightEl,
}: {
  id: string; label: string; type?: string; placeholder: string;
  value: string; onChange: (v: string) => void; required?: boolean;
  icon: React.ElementType; rightEl?: React.ReactNode;
}) {
  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="block font-cinzel text-[10px] tracking-[0.3em] text-primary/70 uppercase mb-2"
      >
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40 pointer-events-none" />
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          required={required}
          autoComplete={type === "password" ? "current-password" : type === "email" ? "email" : "name"}
          className={`
            w-full h-13 pl-11 pr-${rightEl ? "11" : "4"} py-3.5
            bg-white/[0.04] border border-white/10
            font-manrope text-sm text-white placeholder:text-white/25
            focus:outline-none focus:border-primary/60 focus:bg-white/[0.06]
            transition-all duration-300 rounded-sm
          `}
          style={{ paddingRight: rightEl ? "3rem" : "1rem" }}
        />
        {rightEl && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightEl}</div>
        )}
      </div>
    </div>
  );
}

export default function Login() {
  const [, navigate] = useLocation();
  const { login, updateUser, refreshUser } = useAuth();
  const { toast } = useToast();

  const googleLogin = useGoogleLogin({
  onSuccess: async (tokenResponse) => {
    const res = await fetch("/api/auth/google", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        accessToken: tokenResponse.access_token,
      }),
    });

    const user = await res.json();
    toast({
      title: "Google Login Success",
      description: `Welcome ${user.name ?? user.email}`,
    });
    const redirectTo =
    user.role === "admin"
    ? "/portal/admin"
    : user.role === "vendor"
    ? "/portal/vendor"
    : user.role === "venue"
    ? "/portal/venue"
    : "/portal/profile";
    window.location.href = redirectTo;
  },

  onError: () => {
    toast({
      title: "Google Login Failed",
      variant: "destructive",
    });
  }, 
});

  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "vendor" | "venue">("user");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successName, setSuccessName] = useState("");
  const [gstin, setGstin] = useState("");
  const [gstinValid, setGstinValid] = useState<null | boolean>(null);

  // ── Forgot Password OTP flow ──
  const [forgotStep, setForgotStep] = useState<"idle" | "email" | "otp" | "reset" | "done">("idle");
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotToken, setForgotToken] = useState("");
  const [forgotOtp, setForgotOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState("");

  const openForgot = () => {
    setForgotEmail(email);
    setForgotOtp("");
    setForgotToken("");
    setResetToken("");
    setNewPwd("");
    setForgotError("");
    setForgotStep("email");
  };

  const closeForgot = () => setForgotStep("idle");

  const sendForgotOtp = async () => {
    setForgotLoading(true);
    setForgotError("");
    try {
      const r = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail.trim() }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setForgotToken(d.token);
      setForgotStep("otp");
    } catch (e) {
      setForgotError(e instanceof Error ? e.message : "Failed to send OTP.");
    } finally {
      setForgotLoading(false);
    }
  };

  const verifyForgotOtp = async () => {
    setForgotLoading(true);
    setForgotError("");
    try {
      const r = await fetch("/api/auth/verify-reset-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, otp: forgotOtp.trim() }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setResetToken(d.resetToken);
      setForgotStep("reset");
    } catch (e) {
      setForgotError(e instanceof Error ? e.message : "OTP verification failed.");
    } finally {
      setForgotLoading(false);
    }
  };

  const doResetPassword = async () => {
    setForgotLoading(true);
    setForgotError("");
    try {
      const r = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, otp: forgotOtp, newPassword: newPwd }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setForgotStep("done");
    } catch (e) {
      setForgotError(e instanceof Error ? e.message : "Password reset failed.");
    } finally {
      setForgotLoading(false);
    }
  };

  // ── Email Verification (signup) ──
  const [showVerify, setShowVerify] = useState(false);
  const [verifyToken, setVerifyToken] = useState("");
  const [verifyOtp, setVerifyOtp] = useState("");
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyError, setVerifyError] = useState("");
  const [pendingEmail, setPendingEmail] = useState("");
  const [pendingFirstName, setPendingFirstName] = useState("");

  const verifyEmailOtp = async () => {
    setVerifyLoading(true);
    setVerifyError("");
    try {
      const r = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: pendingEmail, otp: verifyOtp.trim() }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setShowVerify(false);
      setSuccessName(d.name?.split(" ")[0] ?? pendingFirstName);
      setSuccess(true);
      // Refresh user state from server (ensures session is present and full user object)
      const refreshed = await refreshUser();
      // fallback to data returned from verify endpoint if refresh didn't return user
      const roleToUse = refreshed?.role ?? d.role;
      const redirectTo =
        roleToUse === "admin"  ? "/portal/admin" :
        roleToUse === "vendor" ? "/portal/vendor" :
        roleToUse === "venue"  ? "/portal/venue"  : "/portal/profile";
      setTimeout(() => navigate(redirectTo), 2000);
    } catch (e) {
      setVerifyError(e instanceof Error ? e.message : "Verification failed.");
    } finally {
      setVerifyLoading(false);
    }
  };

  const resendVerificationOtp = async () => {
    setVerifyError("");
    try {
      const r = await fetch("/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: pendingEmail }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      toast({ title: "Code resent", description: "A new verification code has been sent to your email." });
      setVerifyOtp("");
    } catch (e) {
      setVerifyError(e instanceof Error ? e.message : "Failed to resend code.");
    }
  };

  const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  const GSTIN_PORTAL = "https://services.gst.gov.in/services/searchtp";

  const handleGstinChange = (v: string) => {
    const upper = v.toUpperCase();
    setGstin(upper);
    setGstinValid(upper.length === 0 ? null : GSTIN_REGEX.test(upper));
  };

  const isSignUp = tab === "signup";

  const pwdChecks = useMemo(() => [
    { label: "8+ characters",      pass: password.length >= 8 },
    { label: "Uppercase letter",    pass: /[A-Z]/.test(password) },
    { label: "Number",              pass: /\d/.test(password) },
    { label: "Special character",   pass: /[!@#$%^&*()\-_=+[\]{}|;:,.<>?/~`]/.test(password) },
  ], [password]);

  const pwdStrength = pwdChecks.filter((c) => c.pass).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignUp) {
        if (!pwdChecks.every((c) => c.pass)) {
          throw new Error("Please meet all password requirements before continuing.");
        }
        // Call register directly — server now returns verificationToken instead of user
        const r = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ name: name.trim(), email: email.trim(), password, role }),
        });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error);
        setVerifyToken(d.verificationToken);
        setPendingEmail(email.trim());
        setPendingFirstName(name.trim().split(" ")[0]);
        setVerifyOtp("");
        setVerifyError("");
        setShowVerify(true);
        return; // don't fall through to success
      }
      const userData = await login(email.trim(), password);
      setSuccessName(userData.name.split(" ")[0]);
      setSuccess(true);
      const redirectTo =
        userData.role === "admin"  ? "/portal/admin" :
        userData.role === "vendor" ? "/portal/vendor" :
        userData.role === "venue"  ? "/portal/venue"  : "/portal/profile";
      setTimeout(() => navigate(redirectTo), 2000);
    } catch (err) {
      toast({
        title: isSignUp ? "Registration Failed" : "Sign In Failed",
        description: err instanceof Error ? err.message : "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  /* ── Email Verification Screen ── */
  if (showVerify) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#080604] font-sans overflow-hidden px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.07)_0%,transparent_65%)]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative w-full max-w-sm z-10"
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <p className="font-cinzel text-[10px] tracking-[0.5em] text-primary/60 uppercase mb-3">✦ BookMySquadd ✦</p>
            <div className="w-10 h-px bg-primary/30 mx-auto" />
          </div>

          {/* Card */}
          <div className="bg-white/[0.025] border border-white/10 rounded-sm p-8">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.15)]">
                <Mail className="w-7 h-7 text-primary" />
              </div>
            </div>

            <h2 className="font-cinzel text-center text-lg tracking-[0.15em] uppercase text-white mb-2">
              Verify Your Email
            </h2>
            <p className="font-manrope text-center text-sm text-white/45 mb-7">
              We sent a 6-digit code to{" "}
              <span className="text-primary/80">{pendingEmail}</span>.<br />
              Enter it below to activate your account.
            </p>

            {/* OTP Input */}
            <div className="mb-5">
              <label className="block font-cinzel text-[10px] tracking-[0.3em] text-primary/70 uppercase mb-2">
                Verification Code
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={verifyOtp}
                onChange={e => setVerifyOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                autoFocus
                placeholder="——————"
                className="w-full h-14 px-4 bg-white/[0.04] border border-white/10 font-manrope text-3xl text-white text-center tracking-[0.55em] placeholder:text-white/15 focus:outline-none focus:border-primary/60 transition-all duration-300 rounded-sm"
              />
            </div>

            {/* Error */}
            {verifyError && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-manrope text-xs text-red-400 flex items-center gap-1.5 mb-4"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {verifyError}
              </motion.p>
            )}

            {/* Verify button */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={verifyEmailOtp}
              disabled={verifyLoading || verifyOtp.length < 6}
              className="w-full h-12 bg-primary text-black font-cinzel font-bold text-[11px] tracking-[0.25em] uppercase rounded-sm disabled:opacity-40 transition-opacity shadow-[0_4px_20px_rgba(212,175,55,0.2)] mb-4"
            >
              {verifyLoading ? (
                <span className="flex items-center justify-center gap-3">
                  <motion.span
                    className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full inline-block"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                  />
                  Verifying…
                </span>
              ) : "Verify Email"}
            </motion.button>

            {/* Resend + back */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={resendVerificationOtp}
                className="font-manrope text-xs text-white/40 hover:text-primary transition-colors"
              >
                Resend code
              </button>
              <button
                type="button"
                onClick={() => { setShowVerify(false); setTab("signup"); }}
                className="font-manrope text-xs text-white/40 hover:text-white/70 transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="w-3 h-3" /> Back
              </button>
            </div>
          </div>

          {/* Expiry note */}
          <p className="text-center font-manrope text-[11px] text-white/20 mt-5">
            Code expires in 15 minutes
          </p>
        </motion.div>
      </div>
    );
  }

  /* ── Success Screen ── */
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#080604] font-sans overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_65%)]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center px-8 relative z-10"
        >
          <motion.div
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 18 }}
            className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/50 flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(212,175,55,0.25)]"
          >
            <CheckCircle className="w-12 h-12 text-primary" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
            <p className="font-cinzel text-[10px] tracking-[0.5em] text-primary/70 uppercase mb-4">✦ Welcome ✦</p>
            <div className="w-12 h-px bg-primary/40 mx-auto mb-6" />
            <h2 className="font-cormorant text-5xl md:text-6xl text-white font-light mb-3">
              Namaste, <span className="text-primary italic font-semibold capitalize">{successName}</span>!
            </h2>
            <p className="font-manrope text-white/45 text-sm mt-4 mb-8">Taking you to your dashboard...</p>
            <div className="w-48 h-0.5 bg-white/8 mx-auto rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary/60 to-primary"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, ease: "linear" }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  /* ── Login/Register Form ── */
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="min-h-screen flex font-sans bg-[#080604] overflow-hidden"
    >
      {/* LEFT — cinematic image panel */}
      <div className="hidden lg:flex lg:w-[48%] relative items-end justify-start bg-[#050403] overflow-hidden">
        <motion.img
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4 }}
          src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1000&q=90"
          alt="Wedding"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050403] via-[#050403]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#080604]/60" />
        {/* Gold top strip */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/80 via-primary/50 to-transparent" />

        {/* Content */}
        <div className="relative z-10 px-12 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>
            <p className="font-cinzel text-[9px] tracking-[0.5em] text-primary/60 uppercase mb-3">✦ Premium Platform ✦</p>
            <div className="w-10 h-px bg-primary/50 mb-5" />
            <h1 className="font-cormorant text-4xl xl:text-5xl text-white font-light leading-[1.15] mb-5">
              India's Finest<br />
              <span className="text-primary italic font-semibold">Wedding Planning</span><br />
              Platform
            </h1>
            <p className="font-manrope text-white/45 text-sm leading-relaxed max-w-xs mb-10">
              Access 436+ curated venues, 255+ verified vendors, and your complete wedding planning toolkit.
            </p>

            <div className="flex gap-10">
              {[["436+", "Venues"], ["255+", "Vendors"], ["24+", "Cities"]].map(([n, l]) => (
                <div key={l}>
                  <div className="font-cormorant text-2xl text-primary font-semibold">{n}</div>
                  <div className="font-manrope text-[9px] text-white/35 uppercase tracking-wider mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* RIGHT — form panel */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-10 py-12 relative">
        {/* Subtle radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" />

        {/* Back to home — mobile */}
        <Link
          href="/"
          className="absolute top-5 left-5 flex items-center gap-1.5 font-cinzel text-[9px] tracking-[0.2em] text-white/40 hover:text-primary transition-colors uppercase lg:hidden"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="w-full max-w-md relative z-10"
        >
          {/* Logo — desktop back link */}
          <Link href="/" className="flex items-center gap-3 mb-10 group">
            <div>
              <img
                src={bmsLogo}
                alt="BookMySquadd"
                className="object-contain"
                style={{
                  width: 56,
                  height: 56,
                  filter: "sepia(1) saturate(6) hue-rotate(350deg) brightness(1.3) drop-shadow(0 0 10px rgba(255,215,0,0.7)) drop-shadow(0 0 20px rgba(212,175,55,0.4))",
                  animation: "goldLogoShine 2.5s ease-in-out infinite alternate",
                }}
              />
            </div>
            <span
              className="font-cormorant text-3xl font-bold italic"
              style={{
                background: "linear-gradient(90deg, #b8860b 0%, #ffd700 25%, #fffacd 50%, #ffd700 75%, #b8860b 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "goldShine 3s linear infinite",
                filter: "drop-shadow(0 0 8px rgba(255,215,0,0.55))",
              }}
            >
              BookMySquadd
            </span>
          </Link>

          {/* Heading */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mb-8"
            >
              <h2 className="font-cormorant text-4xl text-white font-light mb-1">
                {isSignUp ? (
                  <>Create <span className="text-primary italic font-semibold">Account</span></>
                ) : (
                  <>Welcome <span className="text-primary italic font-semibold">Back</span></>
                )}
              </h2>
              <p className="font-manrope text-white/40 text-sm">
                {isSignUp
                  ? "Join thousands of couples planning their dream wedding."
                  : "Sign in to access your wedding planning dashboard."}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Tab switcher */}
          <div className="flex rounded-sm bg-white/[0.04] border border-white/8 p-1 mb-8 gap-1">
            {(["signin", "signup"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 font-cinzel text-[10px] tracking-[0.2em] uppercase rounded-sm transition-all duration-300 ${
                  tab === t
                    ? "bg-primary text-black font-bold shadow-sm"
                    : "text-white/45 hover:text-white/70"
                }`}
              >
                {t === "signin" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence>
              {isSignUp && (
                <motion.div key="name-field" variants={fieldVariants} initial="initial" animate="animate" exit="exit">
                  <FloatingInput
                    id="name" label="Full Name" type="text"
                    placeholder="Your full name"
                    value={name} onChange={setName}
                    icon={User} required={isSignUp}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {isSignUp && (
                <motion.div key="role-field" variants={fieldVariants} initial="initial" animate="animate" exit="exit">
                  <label className="block font-cinzel text-[10px] tracking-[0.3em] text-primary/70 uppercase mb-3">
                    I am a…
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {([
                      { value: "vendor", label: "Vendor",       sub: "Photographer, makeup…" },
                      { value: "venue",  label: "Venue Manager",sub: "Hotel, resort, hall…" },
                    ] as const).map(opt => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setRole(opt.value)}
                        className={`flex flex-col items-center text-center px-2 py-3 border rounded-sm transition-all duration-200 ${
                          role === opt.value
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-white/10 bg-white/[0.03] text-white/45 hover:border-primary/30 hover:text-white/65"
                        }`}
                      >
                        <span className="font-cinzel text-[9px] tracking-[0.15em] uppercase leading-tight">{opt.label}</span>
                        <span className="font-manrope text-[9px] text-white/30 mt-1 leading-tight">{opt.sub}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {isSignUp && role === "vendor" && (
                <motion.div key="gstin-field" variants={fieldVariants} initial="initial" animate="animate" exit="exit">
                  <div className="space-y-3 p-4 bg-primary/5 border border-primary/20 rounded-sm">
                    <div className="flex items-center justify-between">
                      <label className="block font-cinzel text-[10px] tracking-[0.3em] text-primary/80 uppercase">
                        GSTIN — GST Identification Number
                      </label>
                      <a
                        href="https://services.gst.gov.in/services/searchtp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 font-cinzel text-[8px] tracking-[0.15em] uppercase text-primary/70 hover:text-primary border border-primary/25 hover:border-primary/50 px-2 py-1 transition-all"
                      >
                        Verify Status <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <div className="relative">
                      <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="e.g. 27AAPFU0939F1ZV"
                        maxLength={15}
                        value={gstin}
                        onChange={e => handleGstinChange(e.target.value)}
                        className={`
                          w-full h-13 pl-11 pr-4 py-3.5
                          bg-white/[0.04] border font-mono tracking-widest uppercase
                          font-manrope text-sm text-white placeholder:text-white/25
                          focus:outline-none focus:bg-white/[0.06] transition-all duration-300 rounded-sm
                          ${gstin.length > 0
                            ? gstinValid === true
                              ? "border-green-500/50 focus:border-green-500/70"
                              : gstinValid === false
                              ? "border-red-500/50 focus:border-red-500/70"
                              : "border-white/10"
                            : "border-white/10 focus:border-primary/60"}
                        `}
                      />
                    </div>
                    {gstin.length > 0 && (
                      <p className={`font-manrope text-[11px] flex items-center gap-1.5 ${gstinValid ? "text-green-400/80" : "text-red-400/80"}`}>
                        {gstinValid === true ? (
                          <><CheckCircle className="w-3 h-3 shrink-0" /> Valid format — verify Active status on the GST portal</>
                        ) : (
                          <><AlertCircle className="w-3 h-3 shrink-0" /> Must be exactly 15 alphanumeric characters</>
                        )}
                      </p>
                    )}
                    <p className="font-manrope text-[11px] text-white/35 leading-snug flex items-start gap-1.5">
                      <AlertCircle className="w-3 h-3 shrink-0 mt-0.5 text-primary/40" />
                      Only vendors with an <strong className="text-white/55">Active GST status</strong> will receive a Verified badge. You can enter this later, but early submission speeds up approval.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <FloatingInput
              id="email" label="Email Address" type="email"
              placeholder="you@example.com"
              value={email} onChange={setEmail}
              icon={Mail} required
            />

            <FloatingInput
              id="password" label="Password"
              type={showPwd ? "text" : "password"}
              placeholder={isSignUp ? "Minimum 8 characters" : "Enter your password"}
              value={password} onChange={setPassword}
              icon={Lock} required
              rightEl={
                <button
                  type="button"
                  onClick={() => setShowPwd(s => !s)}
                  className="text-white/30 hover:text-white/60 transition-colors p-1"
                  tabIndex={-1}
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            {isSignUp && password.length > 0 && (
              <div className="space-y-2.5 -mt-1">
                <div className="flex gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`h-0.5 flex-1 rounded-full transition-all duration-300 ${
                        i < pwdStrength
                          ? pwdStrength === 1 ? "bg-red-500"
                          : pwdStrength === 2 ? "bg-orange-400"
                          : pwdStrength === 3 ? "bg-yellow-400"
                          : "bg-green-400"
                          : "bg-white/12"
                      }`}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                  {pwdChecks.map((c) => (
                    <div
                      key={c.label}
                      className={`flex items-center gap-1.5 font-manrope text-[10px] transition-colors duration-200 ${
                        c.pass ? "text-green-400" : "text-white/30"
                      }`}
                    >
                      {c.pass ? (
                        <CheckCircle className="w-2.5 h-2.5 shrink-0" />
                      ) : (
                        <div className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0" />
                      )}
                      {c.label}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!isSignUp && (
              <div className="flex justify-end -mt-1">
                <button
                  type="button"
                  onClick={openForgot}
                  className="font-manrope text-xs text-primary/70 hover:text-primary transition-colors"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.98 }}
              whileHover={{ scale: loading ? 1 : 1.01 }}
              className="w-full h-13 py-4 bg-primary text-black font-cinzel font-bold text-[11px] tracking-[0.25em] uppercase hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 rounded-sm shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:shadow-[0_6px_28px_rgba(212,175,55,0.35)]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <motion.span
                    className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full inline-block"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                  />
                  {isSignUp ? "Creating Account..." : "Signing In..."}
                </span>
              ) : (
                isSignUp ? "Create Account" : "Sign In"
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/8" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#080604] px-4 font-cinzel text-[9px] tracking-[0.3em] text-white/25 uppercase">or continue with</span>
            </div>
          </div>

          {/* Social buttons */}
          <div className="flex gap-3">
            <motion.a
              href="/api/auth/facebook"
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.02 }}
              className="flex-1 h-11 flex items-center justify-center gap-2.5 bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:border-[#4267B2]/60 hover:bg-[#4267B2]/10 transition-all duration-300 rounded-sm font-manrope text-sm cursor-pointer"
            >
              <FaFacebook className="w-4 h-4 text-[#4267B2]" />
              Facebook
            </motion.a>
            <motion.button
            type="button"
            onClick={() => googleLogin()}
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.02 }}
            className="flex-1 h-11 flex items-center justify-center gap-2.5 bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:border-[#EA4335]/60 hover:bg-[#EA4335]/10 transition-all duration-300 rounded-sm font-manrope text-sm cursor-pointer"
             >
              <FaGoogle className="w-4 h-4 text-[#EA4335]" />
              Google
              </motion.button>
          </div>

          {/* Vendor CTA */}
          <motion.div
            whileHover={{ borderColor: "rgba(212,175,55,0.25)" }}
            className="mt-7 p-5 border border-white/8 bg-white/[0.02] rounded-sm text-center transition-colors duration-300"
          >
            <p className="font-manrope text-sm text-white/40 mb-2">Are you a vendor or event planner?</p>
            <Link
              href="/list-your-business"
              className="font-cinzel text-[10px] tracking-[0.2em] uppercase text-primary hover:text-primary/70 transition-colors"
            >
              Register your business →
            </Link>
          </motion.div>

          <p className="mt-6 text-center font-manrope text-xs text-white/25">
            By continuing, you agree to our{" "}
            <Link href="/terms-of-service" className="text-primary/60 hover:text-primary transition-colors">Terms of Service</Link>
            {" "}and{" "}
            <Link href="/privacy-policy" className="text-primary/60 hover:text-primary transition-colors">Privacy Policy</Link>.
          </p>
        </motion.div>
      </div>

      {/* ── Forgot Password Modal ── */}
      <AnimatePresence>
        {forgotStep !== "idle" && (
          <motion.div
            key="forgot-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
            style={{ background: "rgba(4,3,2,0.85)", backdropFilter: "blur(6px)" }}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="relative w-full max-w-sm bg-[#0d0b08] border border-white/10 rounded-t-2xl sm:rounded-xl p-8 mx-0 sm:mx-4"
            >
              {/* Gold accent line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-cinzel text-sm tracking-[0.25em] uppercase text-white">
                  {forgotStep === "email" && "Reset Password"}
                  {forgotStep === "otp"   && "Enter OTP"}
                  {forgotStep === "reset" && "New Password"}
                  {forgotStep === "done"  && "Password Reset"}
                </h3>
                {forgotStep !== "done" && (
                  <button onClick={closeForgot} className="text-white/40 hover:text-white transition-colors">
                    <span className="sr-only">Close</span>
                    ✕
                  </button>
                )}
              </div>

              {/* Step 1 — Email */}
              {forgotStep === "email" && (
                <div className="space-y-5">
                  <p className="font-manrope text-sm text-white/50">Enter your email and we'll send a 6-digit OTP.</p>
                  <FloatingInput
                    id="forgot-email" label="Email Address" type="email"
                    placeholder="you@example.com"
                    value={forgotEmail} onChange={setForgotEmail}
                    icon={Mail}
                  />
                  {forgotError && (
                    <p className="font-manrope text-xs text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />{forgotError}
                    </p>
                  )}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={sendForgotOtp}
                    disabled={forgotLoading || !forgotEmail.trim()}
                    className="w-full h-11 bg-primary text-black font-cinzel font-bold text-[10px] tracking-[0.2em] uppercase rounded-sm disabled:opacity-40 transition-opacity"
                  >
                    {forgotLoading ? "Sending…" : "Send OTP"}
                  </motion.button>
                </div>
              )}

              {/* Step 2 — OTP */}
              {forgotStep === "otp" && (
                <div className="space-y-5">
                  <p className="font-manrope text-sm text-white/50">
                    Check your inbox for a 6-digit code sent to <span className="text-primary/80">{forgotEmail}</span>.
                  </p>
                  <div>
                    <label className="block font-cinzel text-[10px] tracking-[0.3em] text-primary/70 uppercase mb-2">OTP Code</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={forgotOtp}
                      onChange={e => setForgotOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      className="w-full h-13 px-4 bg-white/[0.04] border border-white/10 font-manrope text-2xl text-white text-center tracking-[0.5em] placeholder:text-white/20 focus:outline-none focus:border-primary/60 transition-all duration-300 rounded-sm"
                      placeholder="——————"
                    />
                  </div>
                  {forgotError && (
                    <p className="font-manrope text-xs text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />{forgotError}
                    </p>
                  )}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={verifyForgotOtp}
                    disabled={forgotLoading || forgotOtp.length < 6}
                    className="w-full h-11 bg-primary text-black font-cinzel font-bold text-[10px] tracking-[0.2em] uppercase rounded-sm disabled:opacity-40 transition-opacity"
                  >
                    {forgotLoading ? "Verifying…" : "Verify OTP"}
                  </motion.button>
                  <button
                    onClick={() => setForgotStep("email")}
                    className="w-full text-center font-manrope text-xs text-white/40 hover:text-primary transition-colors"
                  >
                    Resend OTP
                  </button>
                </div>
              )}

              {/* Step 3 — New password */}
              {forgotStep === "reset" && (
                <div className="space-y-5">
                  <p className="font-manrope text-sm text-white/50">Choose a strong new password for your account.</p>
                  <FloatingInput
                    id="new-pwd" label="New Password" type={showNewPwd ? "text" : "password"}
                    placeholder="New secure password"
                    value={newPwd} onChange={setNewPwd}
                    icon={Lock}
                    rightEl={
                      <button type="button" onClick={() => setShowNewPwd(!showNewPwd)} className="text-white/40 hover:text-white/70 transition-colors">
                        {showNewPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    }
                  />
                  {forgotError && (
                    <p className="font-manrope text-xs text-red-400 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />{forgotError}
                    </p>
                  )}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={doResetPassword}
                    disabled={forgotLoading || newPwd.length < 8}
                    className="w-full h-11 bg-primary text-black font-cinzel font-bold text-[10px] tracking-[0.2em] uppercase rounded-sm disabled:opacity-40 transition-opacity"
                  >
                    {forgotLoading ? "Resetting…" : "Reset Password"}
                  </motion.button>
                </div>
              )}

              {/* Step 4 — Done */}
              {forgotStep === "done" && (
                <div className="text-center space-y-5">
                  <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                    <CheckCircle className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="font-manrope text-sm text-white/70 mb-1">Your password has been updated.</p>
                    <p className="font-manrope text-xs text-white/40">Sign in below with your new password.</p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { closeForgot(); setTab("signin"); }}
                    className="w-full h-11 bg-primary text-black font-cinzel font-bold text-[10px] tracking-[0.2em] uppercase rounded-sm"
                  >
                    Sign In Now
                  </motion.button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}