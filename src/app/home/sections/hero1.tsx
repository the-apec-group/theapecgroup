"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, animate } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

/* ─── TYPES ───────────────────────────────────────────────────────────────── */
interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  drift: number;
}

interface StatItem {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
}

/* ─── DATA ────────────────────────────────────────────────────────────────── */
const stats: StatItem[] = [
  { value: "1989", numericValue: 1989, suffix: "", label: "Founded" },
  { value: "30+", numericValue: 30, suffix: "+", label: "Years Experience" },
  { value: "6", numericValue: 6, suffix: "", label: "Core Services" },
];

/* ─── ANIMATED COUNTER ────────────────────────────────────────────────────── */
function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [display, setDisplay] = useState(0);
  const hasRun = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const controls = animate(0, target, {
            duration: 1.8,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => setDisplay(Math.round(v)),
          });
          return () => controls.stop();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* ─── PARTICLE FIELD ──────────────────────────────────────────────────────── */
function ParticleField() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generated: Particle[] = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      opacity: Math.random() * 0.35 + 0.08,
      duration: Math.random() * 12 + 8,
      delay: Math.random() * 6,
      drift: (Math.random() - 0.5) * 120,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 z-[25] pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, rgba(255,70,79,${p.opacity * 1.5}) 0%, rgba(198,41,49,${p.opacity}) 50%, transparent 100%)`,
            boxShadow: `0 0 ${p.size * 3}px rgba(198,41,49,${p.opacity * 0.8})`,
          }}
          animate={{
            y: [0, -80, -160, -200],
            x: [0, p.drift * 0.3, p.drift * 0.7, p.drift],
            opacity: [0, p.opacity, p.opacity * 0.7, 0],
            scale: [0.5, 1, 1.1, 0.4],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* Larger ambient orbs */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${20 + i * 25}%`,
            bottom: "10%",
            width: 6 + i * 2,
            height: 6 + i * 2,
            background: "rgba(255,100,80,0.25)",
            filter: "blur(1px)",
          }}
          animate={{
            y: [0, -300],
            x: [0, (i - 1) * 60],
            opacity: [0, 0.4, 0],
            scale: [0.8, 1.3, 0.5],
          }}
          transition={{
            duration: 15 + i * 4,
            delay: i * 3,
            repeat: Infinity,
            ease: [0.45, 0.05, 0.55, 0.95],
          }}
        />
      ))}
    </div>
  );
}

/* ─── LIGHT SWEEP ─────────────────────────────────────────────────────────── */
function LightSweep() {
  return (
    <motion.div
      className="absolute inset-0 z-[22] pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.12, 0] }}
      transition={{ duration: 3, delay: 1.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 8 }}
      style={{
        background:
          "linear-gradient(105deg, transparent 20%, rgba(255,180,120,0.25) 50%, transparent 80%)",
      }}
    />
  );
}

/* ─── STAT CARD ───────────────────────────────────────────────────────────── */
function StatCard({ stat, index }: { stat: StatItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.65 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-start px-5 py-3 rounded-xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Red glow corner */}
      <div
        className="absolute top-0 left-0 w-8 h-8 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(198,41,49,0.35) 0%, transparent 70%)",
          transform: "translate(-30%, -30%)",
        }}
      />
      <span className="text-2xl font-black text-white tracking-tight drop-shadow-lg relative z-10">
        <AnimatedCounter target={stat.numericValue} suffix={stat.suffix} />
      </span>
      <span className="text-[10px] font-bold tracking-widest uppercase text-white/50 mt-0.5 relative z-10">
        {stat.label}
      </span>
    </motion.div>
  );
}

/* ─── HERO ────────────────────────────────────────────────────────────────── */
const Hero1: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax mouse tracking
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { damping: 50, stiffness: 120 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width - 0.5;
      const cy = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(cx * 18);
      rawY.set(cy * 10);
    },
    [rawX, rawY]
  );

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove as EventListener);
    return () => el.removeEventListener("mousemove", handleMouseMove as EventListener);
  }, [handleMouseMove]);

  return (
    <>
      {/* ── DESKTOP HERO ──────────────────────────────────────────────────── */}
      <section
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden hidden md:block"
      >
        {/* ── Background image with parallax ── */}
        {isDesktop && (
          <motion.div
            className="absolute inset-[-3%] z-10"
            style={{ x, y, scale: 1.06 }}
          >
            <Image
              src="/images/hero-ai.png"
              alt="AI Technology Hero"
              fill
              priority
              quality={90}
              className="object-cover object-[85%_15%]"
            />
          </motion.div>
        )}

        {/* ── Cinematic gradient layers ── */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(100deg, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.45) 35%, rgba(0,0,0,0.15) 65%, rgba(0,0,0,0.0) 100%)",
          }}
        />
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.25) 0%, transparent 40%, rgba(0,0,0,0.05) 100%)",
          }}
        />

        {/* ── Pulsing red ambient glow (bottom-left) ── */}
        <motion.div
          className="absolute z-[21] pointer-events-none rounded-full"
          style={{
            width: 600,
            height: 400,
            bottom: "-10%",
            left: "-5%",
            background:
              "radial-gradient(ellipse, rgba(198,41,49,0.18) 0%, rgba(198,41,49,0.06) 50%, transparent 75%)",
            filter: "blur(40px)",
          }}
          animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* ── Particles ── */}
        <ParticleField />

        {/* ── Cinematic light sweep ── */}
        <LightSweep />

        {/* ── Content ── */}
        <div className="relative z-30 hidden md:flex flex-col justify-center h-full px-4 sm:px-8 lg:px-16 xl:px-24 max-w-[1440px] mx-auto">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-7"
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-[#c62931]"
              animate={{ boxShadow: ["0 0 0 0 rgba(198,41,49,0.5)", "0 0 0 6px rgba(198,41,49,0)", "0 0 0 0 rgba(198,41,49,0)"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-white/80 drop-shadow-md">
              Since 1989 · Atlanta Petroleum Equipment Company
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-white font-black leading-[1.0] tracking-tight drop-shadow-2xl
              text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl
              max-w-xs md:max-w-md lg:max-w-xl xl:max-w-3xl 2xl:max-w-4xl mb-7"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Atlanta&apos;s{" "}
            <motion.span
              className="relative inline-block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              <span
                className="text-[#ff464f] relative z-10"
                style={{
                  textShadow:
                    "0 0 60px rgba(198,41,49,0.7), 0 0 120px rgba(198,41,49,0.3), 0 2px 8px rgba(0,0,0,0.8)",
                }}
              >
                One Stop Shop
              </span>
              {/* Animated underline accent */}
              <motion.span
                className="absolute bottom-0 left-0 h-[3px] rounded-full"
                style={{
                  background: "linear-gradient(90deg, #c62931, #ff6b6b, transparent)",
                }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.span>
            <br />
            for Petroleum Equipment.
          </motion.h1>

          {/* Body copy */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/75 text-sm lg:text-base leading-relaxed max-w-xs md:max-w-sm lg:max-w-md mb-10 drop-shadow-lg font-medium"
          >
            Protecting your business, customers, and future since 1989 — construction,
            compliance, financing, and electrical, all under one trusted
            roof. Also serving Houston, TX.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-5 mb-14"
          >
            <Link
              href="/contact-us"
              className="group relative inline-flex items-center gap-3 bg-[#c62931] hover:bg-[#a8232a] text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded-full transition-all duration-300 overflow-hidden hover:shadow-[0_0_40px_rgba(198,41,49,0.5)]"
            >
              {/* Shimmer sweep */}
              <motion.span
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)",
                }}
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
              />
              <span className="relative z-10">Get a Free Consultation</span>
              <span className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-white/15 group-hover:bg-white/25 transition-colors duration-300">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-semibold tracking-wide transition-all duration-300 border-b border-white/20 hover:border-white/60 pb-0.5"
            >
              Explore Services
              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.span>
            </Link>
          </motion.div>

          {/* Stats — glassmorphism cards */}
          <div className="flex items-center gap-3">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </div>

        {/* Bottom edge fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-24 z-30 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.4))",
          }}
        />
      </section>

      {/* ── MOBILE SECTION ────────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-[#0a0a0a] py-44 md:hidden">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Pulsing ambient glow */}
        <motion.div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(198,41,49,0.25) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c62931] to-transparent" />

        {/* Mobile particles (lighter set) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${15 + i * 18}%`,
                bottom: "15%",
                width: 3 + (i % 3),
                height: 3 + (i % 3),
                background: "rgba(198,41,49,0.5)",
                boxShadow: "0 0 8px rgba(198,41,49,0.4)",
              }}
              animate={{
                y: [0, -200],
                opacity: [0, 0.5, 0],
                x: [(i % 2 === 0 ? 20 : -20), 0],
              }}
              transition={{
                duration: 8 + i * 2,
                delay: i * 1.5,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 px-6">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 mb-5"
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-[#c62931]"
              animate={{ boxShadow: ["0 0 0 0 rgba(198,41,49,0.5)", "0 0 0 6px rgba(198,41,49,0)", "0 0 0 0 rgba(198,41,49,0)"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-white/40">
              Since 1989 · APEC Group
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-white font-black leading-[1.05] tracking-tight text-4xl mb-5"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Atlanta&apos;s{" "}
            <span
              className="text-[#c62931]"
              style={{
                textShadow: "0 0 40px rgba(198,41,49,0.5)",
              }}
            >
              One Stop Shop
            </span>
            <br />
            for Petroleum Equipment.
          </motion.h1>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/50 text-sm leading-relaxed mb-8"
          >
            Protecting your business, customers, and future since 1989 — construction,
            compliance, financing, and electrical, all under one trusted
            roof. Also serving Houston, TX.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 mb-10"
          >
            <Link
              href="/contact-us"
              className="group relative inline-flex items-center justify-center gap-3 bg-[#c62931] hover:bg-[#a8232a] text-white font-bold text-sm tracking-wide px-7 py-4 rounded-full transition-all duration-300 overflow-hidden"
            >
              <motion.span
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)",
                }}
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
              />
              <span className="relative z-10">Get a Free Consultation</span>
              <span className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-white/15 group-hover:bg-white/25 transition-colors duration-300">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 border border-white/10 text-white/60 hover:text-white hover:border-white/25 text-sm font-semibold tracking-wide px-7 py-4 rounded-full transition-all duration-300"
            >
              Explore Services
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Stats — glassmorphism cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-8"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center rounded-xl py-3 px-2"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <span className="text-2xl font-black text-white tracking-tight">
                  <AnimatedCounter target={stat.numericValue} suffix={stat.suffix} />
                </span>
                <span className="text-[9px] font-bold tracking-widest uppercase text-white/30 mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </section>
    </>
  );
};

export default Hero1;
