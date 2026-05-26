import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import bmsLogo from "@assets/image_1779796530645.png";

interface Props {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: Props) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 2000);
    const doneTimer = setTimeout(() => onComplete(), 2650);
    return () => { clearTimeout(exitTimer); clearTimeout(doneTimer); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden select-none"
          style={{ background: "radial-gradient(ellipse at 50% 42%, #180e05 0%, #070503 65%)" }}
        >
          {/* Ambient gold glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute pointer-events-none"
            style={{
              width: 700,
              height: 700,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(212,175,55,0.11) 0%, transparent 68%)",
            }}
          />

          {/* Upper decorative line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.1 }}
            className="absolute"
            style={{
              top: "calc(50% - 126px)",
              left: "50%",
              transform: "translateX(-50%)",
              width: 380,
              height: 1,
              background: "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.55) 30%, #d4af37 50%, rgba(212,175,55,0.55) 70%, transparent 100%)",
            }}
          />

          {/* Lower decorative line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.2 }}
            className="absolute"
            style={{
              top: "calc(50% + 126px)",
              left: "50%",
              transform: "translateX(-50%)",
              width: 380,
              height: 1,
              background: "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.55) 30%, #d4af37 50%, rgba(212,175,55,0.55) 70%, transparent 100%)",
            }}
          />

          {/* EST. 2024 header */}
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute font-cinzel text-center"
            style={{
              top: "calc(50% - 108px)",
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: 11,
              letterSpacing: "0.45em",
              color: "rgba(212,175,55,0.80)",
              whiteSpace: "nowrap",
            }}
          >
            ✦&nbsp;&nbsp;EST. 2024&nbsp;&nbsp;✦
          </motion.p>

          {/* Corner ornaments */}
          {[
            { top: "calc(50% - 134px)", left: "calc(50% - 200px)" },
            { top: "calc(50% - 134px)", left: "calc(50% + 196px)" },
            { top: "calc(50% + 118px)", left: "calc(50% - 200px)" },
            { top: "calc(50% + 118px)", left: "calc(50% + 196px)" },
          ].map((pos, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.55 + i * 0.05 }}
              className="absolute font-cinzel"
              style={{ ...pos, color: "rgba(212,175,55,0.6)", fontSize: 10, lineHeight: 1 }}
            >
              ✦
            </motion.span>
          ))}

          {/* Main content column */}
          <div className="relative flex flex-col items-center gap-4">

            {/* Logo mark */}
            <motion.div
              initial={{ scale: 0.55, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="rounded-full bg-white p-1.5 overflow-hidden flex-shrink-0"
              style={{
                width: 108,
                height: 108,
                boxShadow: "0 0 32px rgba(212,175,55,0.65), 0 0 60px rgba(212,175,55,0.30)",
              }}
            >
              <img
                src={bmsLogo}
                alt="Book My Squad"
                className="w-full h-full object-contain rounded-full"
              />
            </motion.div>

            {/* Brand name — BOOK MY SQUAD */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="font-cinzel font-bold text-center tracking-widest"
              style={{
                fontSize: "clamp(26px, 4.5vw, 48px)",
                letterSpacing: "0.22em",
                color: "#ffffff",
                textShadow: "0 0 40px rgba(212,175,55,0.35), 0 2px 4px rgba(0,0,0,0.6)",
              }}
            >
              BOOK MY SQUAD
            </motion.h1>

            {/* Divider ornament */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.5, delay: 1.05 }}
              className="flex items-center gap-3"
            >
              <div style={{ width: 48, height: 1, background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.8))" }} />
              <span style={{ color: "rgba(212,175,55,0.85)", fontSize: 9 }}>✦</span>
              <div style={{ width: 48, height: 1, background: "linear-gradient(90deg, rgba(212,175,55,0.8), transparent)" }} />
            </motion.div>

            {/* Tagline — PREMIUM EVENT PLANNING */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="font-cinzel text-center"
              style={{
                fontSize: 10,
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                color: "rgba(212,175,55,0.85)",
              }}
            >
              PREMIUM EVENT PLANNING
            </motion.p>

            {/* Loading bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.3 }}
              style={{
                width: 140,
                height: 1,
                background: "rgba(255,255,255,0.08)",
                marginTop: 10,
                overflow: "hidden",
              }}
            >
              <motion.div
                initial={{ scaleX: 0, transformOrigin: "left center" }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.3, delay: 1.55, ease: "linear" }}
                style={{
                  height: "100%",
                  background: "linear-gradient(90deg, rgba(212,175,55,0.35), #d4af37, rgba(212,175,55,0.35))",
                }}
              />
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
