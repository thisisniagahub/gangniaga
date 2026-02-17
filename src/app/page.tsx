"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Zap,
  Globe,
  Users,
  FileText,
  Wrench,
  Sparkles,
  Mail,
  MessageCircle,
  Play,
  ChevronRight,
  Check,
} from "lucide-react";
import { useRef, useState, useEffect, useMemo } from "react";
import { TextScramble } from "@/components/ui/TextScramble";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroTerminal } from "@/components/ui/HeroTerminal";
import { InteractiveGrid } from "@/components/ui/InteractiveGrid";

// ─────────────────────────────────────────────────────────────
// SEEDED RANDOM GENERATOR FOR CONSISTENT PARTICLES
// ─────────────────────────────────────────────────────────────
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateParticles(quantity: number) {
  return Array.from({ length: quantity }, (_, i) => ({
    id: i,
    x: seededRandom(i * 1.1) * 100,
    y: seededRandom(i * 2.2) * 100,
    size: seededRandom(i * 3.3) * 3 + 1,
    duration: seededRandom(i * 4.4) * 20 + 10,
    delay: seededRandom(i * 5.5) * 10,
  }));
}

// ─────────────────────────────────────────────────────────────
// FLOATING PARTICLES COMPONENT
// ─────────────────────────────────────────────────────────────
function Particles({ quantity = 40 }: { quantity?: number }) {
  const particles = useMemo(() => generateParticles(quantity), [quantity]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gang-cyan/30"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SPOTLIGHT CARD COMPONENT
// ─────────────────────────────────────────────────────────────
function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPosition({ x, y });

    // 3D Tilt calculation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const tiltX = (y - centerY) / 10;
    const tiltY = (centerX - x) / 10;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02, 1.02, 1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gang-surface/80 backdrop-blur-xl transition-all duration-300 ease-out hover:border-gang-cyan/40 hover:shadow-[0_0_80px_-12px_rgba(0,242,255,0.4),0_0_20px_-5px_rgba(139,92,246,0.3)] ${className}`}
    >
      {/* Spotlight effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: isHovered
            ? `radial-gradient(800px circle at ${position.x}px ${position.y}px, rgba(0, 242, 255, 0.12), transparent 40%)`
            : "",
        }}
      />
      {/* Gradient border glow on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gang-cyan/20 via-gang-purple/20 to-gang-blue/20 blur-xl" />
      </div>
      {/* Inner glow line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gang-cyan/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10" style={{ transform: 'translateZ(20px)' }}>{children}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SHIMMER BUTTON COMPONENT
// ─────────────────────────────────────────────────────────────
function ShimmerButton({
  children,
  className = "",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-gang-cyan via-gang-blue to-gang-purple px-8 py-4 text-lg font-bold text-gang-midnight transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,242,255,0.4)] active:scale-95 ${className}`}
      {...props}
    >
      {/* Shimmer overlay */}
      <span className="absolute inset-0 overflow-hidden rounded-xl">
        <span className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </span>
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// ANIMATED COUNTER COMPONENT
// ─────────────────────────────────────────────────────────────
function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState("0");
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          // Parse numeric value
          const numericValue = parseInt(value.replace(/[^0-9]/g, ""));
          let current = 0;
          const increment = numericValue / 50;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
              setDisplayValue(value);
              clearInterval(timer);
            } else {
              setDisplayValue(Math.floor(current).toString());
            }
          }, 30);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// STATS DATA
// ─────────────────────────────────────────────────────────────
const stats = [
  { value: "36", suffix: "+", label: "AI Tools", icon: Wrench },
  { value: "67", suffix: "+", label: "Legal Docs", icon: FileText },
  { value: "1200", suffix: "+", label: "Usahawan", icon: Users },
  { value: "100", suffix: "M", label: "Target GMV", icon: Sparkles },
];

// ─────────────────────────────────────────────────────────────
// FEATURES DATA
// ─────────────────────────────────────────────────────────────
const features = [
  "Native WhatsApp & Telegram Integration",
  "Multi-model AI Support (GPT, Claude, Gemini)",
  "Zero-code Setup dalam 5 minit",
  "Malaysian-first dengan Bahasa Melayu support",
];

// ─────────────────────────────────────────────────────────────
// FOOTER DATA
// ─────────────────────────────────────────────────────────────
const footerLinks = {
  ecosystem: [
    { label: "NiagaBot", href: "#" },
    { label: "App Factory", href: "#" },
    { label: "AI Tools", href: "#" },
    { label: "Legal Docs", href: "#" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Community", href: "#" },
    { label: "Support", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};

// ─────────────────────────────────────────────────────────────
// ANIMATION VARIANTS
// ─────────────────────────────────────────────────────────────
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const } },
};

// ─────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gang-midnight">
      {/* ═══════════════════════════════════════════════════════════
          AURORA BACKGROUND - Premium mesh gradient effect
      ═══════════════════════════════════════════════════════════ */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Aurora blobs with mesh gradient */}
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />

        {/* Interactive Grid */}
        <InteractiveGrid />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />

        {/* Floating particles */}
        <Particles quantity={30} />

        {/* Noise overlay texture */}
        <div className="noise-overlay" />

        {/* Scan line effect */}
        <div className="scan-line" />
      </div>

      {/* ═══════════════════════════════════════════════════════════
          NAVBAR - Glassmorphism sticky nav
      ═══════════════════════════════════════════════════════════ */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-gang-midnight/60 backdrop-blur-2xl">
        <div className="container mx-auto flex h-20 items-center justify-between px-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gang-cyan to-gang-purple">
              <span className="text-xl">🦅</span>
            </div>
            <span className="text-2xl font-bold tracking-tighter text-text-titanium">
              GANG<span className="text-transparent bg-clip-text bg-gradient-to-r from-gang-cyan to-gang-purple">NIAGA</span>
            </span>
          </motion.div>

          <div className="hidden gap-8 md:flex">
            {["Ecosystem", "Stats", "Pricing", "Docs"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-text-slate transition-all duration-300 hover:text-gang-cyan hover:drop-shadow-[0_0_8px_rgba(0,242,255,0.5)]"
              >
                {item}
              </a>
            ))}
          </div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative overflow-hidden rounded-full bg-gang-cyan px-6 py-2.5 text-sm font-semibold text-gang-midnight transition-all hover:shadow-[0_0_30px_rgba(0,242,255,0.5)]"
          >
            <span className="relative z-10">Join the Gang</span>
            <div className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-300 group-hover:translate-x-full" />
          </motion.button>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION - The money shot
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-gang-cyan/30 bg-gang-cyan/10 px-5 py-2 text-sm font-medium text-gang-cyan animate-glow">
              <Zap className="h-4 w-4" />
              <span>AI-POWERED ECOSYSTEM</span>
              <ChevronRight className="h-4 w-4" />
            </span>
          </motion.div>

          {/* Main heading with animated reveal */}
          <motion.h1
            variants={fadeInUp}
            className="text-6xl font-black tracking-tighter md:text-8xl lg:text-9xl"
          >
            <motion.div
              className="block text-text-titanium"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <TextScramble>BUILD YOUR</TextScramble>
            </motion.div>
            <motion.span
              className="relative inline-block"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gang-cyan via-gang-blue to-gang-purple animate-gradient-x">
                EMPIRE
              </span>
              {/* Glow effect behind text */}
              <span className="absolute inset-0 blur-3xl opacity-50 bg-gradient-to-r from-gang-cyan via-gang-blue to-gang-purple" />
            </motion.span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-8 max-w-2xl text-lg text-text-slate md:text-xl leading-relaxed"
          >
            Satu-satunya ekosistem AI terhebat untuk usahawan Malaysia.
            <br />
            <span className="text-text-titanium font-medium">
              Bukan sekadar tools — tapi peluru untuk dominate industri.
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row"
          >
            <MagneticButton>
              <ShimmerButton>
                Explore Ecosystem <ArrowRight className="h-5 w-5" />
              </ShimmerButton>
            </MagneticButton>

            <MagneticButton>
              <button className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-gang-cyan/20">
                  <Play className="h-4 w-4 text-gang-cyan" />
                </div>
                Watch Demo
              </button>
            </MagneticButton>
          </motion.div>

          {/* Terminal Demo */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 flex justify-center"
          >
            <HeroTerminal />
          </motion.div>

          {/* Features list */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 flex flex-wrap justify-center gap-6"
          >
            {features.map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-text-slate"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gang-cyan/20">
                  <Check className="h-3 w-3 text-gang-cyan" />
                </div>
                {feature}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-text-dim"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="h-12 w-0.5 bg-gradient-to-b from-gang-cyan to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          STATS SECTION - Animated numbers with spotlight cards
      ═══════════════════════════════════════════════════════════ */}
      <section id="stats" className="relative z-10 py-32">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 gap-6 md:grid-cols-4"
          >
            {stats.map((stat, index) => (
              <motion.div key={index} variants={scaleIn}>
                <SpotlightCard className="p-8 text-center">
                  <stat.icon className="mx-auto mb-4 h-10 w-10 text-gang-cyan" />
                  <div className="text-4xl font-black text-text-titanium md:text-5xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-2 text-sm font-medium text-text-slate">
                    {stat.label}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          BENTO GRID SECTION - Premium glassmorphism cards
      ═══════════════════════════════════════════════════════════ */}
      <section id="ecosystem" className="relative z-10 py-24">
        <div className="container mx-auto px-6">
          {/* Section header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mb-16 text-center"
          >
            <motion.span
              variants={fadeInUp}
              className="text-sm font-semibold uppercase tracking-widest text-gang-cyan"
            >
              Our Ecosystem
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mt-4 text-4xl font-bold tracking-tight md:text-6xl"
            >
              Senjata untuk{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gang-cyan to-gang-purple">
                Dominasi
              </span>
            </motion.h2>
          </motion.div>

          {/* Bento grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {/* NiagaBot - Hero card */}
            <motion.div variants={fadeInUp} className="md:col-span-2 md:row-span-2">
              <SpotlightCard className="h-full min-h-[500px] p-10 flex flex-col justify-between">
                <div>
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-gang-cyan/10 px-4 py-2 text-sm font-medium text-gang-cyan">
                    <Bot className="h-4 w-4" /> Flagship Product
                  </div>
                  <h3 className="text-4xl font-bold text-text-titanium md:text-5xl">
                    NiagaBot
                  </h3>
                  <p className="mt-4 text-lg text-text-slate max-w-md">
                    AI Gateway paling powerful untuk pasar Malaysia. Connect any LLM
                    ke WhatsApp & Telegram dalam 5 minit.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-full bg-gang-cyan/10 px-4 py-2 text-sm font-medium text-gang-cyan border border-gang-cyan/20">
                    WhatsApp
                  </span>
                  <span className="rounded-full bg-gang-purple/10 px-4 py-2 text-sm font-medium text-gang-purple border border-gang-purple/20">
                    Telegram
                  </span>
                  <span className="rounded-full bg-gang-blue/10 px-4 py-2 text-sm font-medium text-gang-blue border border-gang-blue/20">
                    Multi-LLM
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* App Factory */}
            <motion.div variants={fadeInUp}>
              <SpotlightCard className="p-8 h-full">
                <Zap className="mb-4 h-10 w-10 text-gang-purple" />
                <h3 className="text-2xl font-bold text-text-titanium">App Factory</h3>
                <p className="mt-3 text-text-slate">
                  Generate apps from templates dalam minit. From idea to production.
                </p>
              </SpotlightCard>
            </motion.div>

            {/* Legal Docs */}
            <motion.div variants={fadeInUp}>
              <SpotlightCard className="p-8 h-full">
                <FileText className="mb-4 h-10 w-10 text-gang-blue" />
                <h3 className="text-2xl font-bold text-text-titanium">67+ Docs</h3>
                <p className="mt-3 text-text-slate">
                  Legal templates siap pakai. Agreement, NDA, Invoice — semua ada.
                </p>
              </SpotlightCard>
            </motion.div>

            {/* AI Tools */}
            <motion.div variants={fadeInUp} className="md:col-span-3">
              <SpotlightCard className="p-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                  <div>
                    <Wrench className="mb-4 h-10 w-10 text-gang-cyan" />
                    <h3 className="text-2xl font-bold text-text-titanium">
                      36+ AI Tools
                    </h3>
                    <p className="mt-3 text-text-slate max-w-xl">
                      Arsenal lengkap untuk setiap niche. Content creation, analytics,
                      automations — semuanya dalam satu ecosystem.
                    </p>
                  </div>
                  <ShimmerButton className="whitespace-nowrap">
                    Explore All Tools <ArrowRight className="h-5 w-5" />
                  </ShimmerButton>
                </div>
              </SpotlightCard>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          TESTIMONIALS SECTION - Social proof
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span
              variants={fadeInUp}
              className="text-sm font-semibold uppercase tracking-widest text-gang-cyan"
            >
              Trusted by Leaders
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mt-4 text-4xl font-bold tracking-tight md:text-5xl"
            >
              Apa Kata{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gang-cyan to-gang-purple">
                Usahawan
              </span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid gap-8 md:grid-cols-3"
          >
            {[
              {
                name: "Ahmad Rizal",
                role: "Founder, TechStartup MY",
                quote: "NiagaBot transform cara kami handle customer queries. Response time turun 80%, customer satisfaction naik gila!",
                avatar: "🧑‍💼",
              },
              {
                name: "Siti Nurhaliza",
                role: "CEO, E-com Empire",
                quote: "67 legal docs in one place? Game changer! Dulu bayar lawyer beribu-ribu, sekarang semua templat dah ready.",
                avatar: "👩‍💻",
              },
              {
                name: "Hafiz Rahman",
                role: "Dropship King",
                quote: "AI tools dalam GangNiaga ecosystem memang level lain. Content marketing aku sekarang auto-pilot!",
                avatar: "🧔",
              },
            ].map((testimonial, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <SpotlightCard className="p-8 h-full flex flex-col">
                  <div className="flex-1">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-gang-cyan" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-text-slate leading-relaxed italic">
                      {`"${testimonial.quote}"`}
                    </p>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gang-cyan/20 to-gang-purple/20 text-2xl">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-text-titanium">{testimonial.name}</div>
                      <div className="text-sm text-text-dim">{testimonial.role}</div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PARTNER LOGOS - Infinite scroll trust band
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-16 border-y border-white/5 bg-gang-surface/20 overflow-hidden">
        <div className="container mx-auto px-6 text-center mb-8">
          <span className="text-sm font-medium uppercase tracking-widest text-text-dim">
            Powered by World-Class Technology
          </span>
        </div>
        <div className="relative">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gang-midnight to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gang-midnight to-transparent z-10" />

          {/* Scrolling logos */}
          <motion.div
            className="flex gap-16 items-center"
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex gap-16 items-center">
                {["OpenClaw", "Supabase", "Next.js", "Tailwind", "Vercel", "Gemini", "Claude", "WhatsApp", "Telegram"].map((brand, i) => (
                  <div
                    key={`${setIndex}-${i}`}
                    className="flex h-12 items-center gap-2 px-6 rounded-xl bg-white/5 border border-white/10 text-text-slate hover:text-text-titanium hover:border-gang-cyan/30 transition-all duration-300 whitespace-nowrap"
                  >
                    <span className="text-lg font-bold">{brand}</span>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CTA SECTION - Final push
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-32">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <SpotlightCard className="p-12 md:p-20 text-center overflow-hidden">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-gang-cyan/5 via-gang-purple/5 to-gang-blue/5" />

              <div className="relative z-10">
                <h2 className="text-4xl font-bold tracking-tight md:text-6xl text-text-titanium">
                  Ready to{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gang-cyan to-gang-purple">
                    Dominate
                  </span>
                  ?
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-lg text-text-slate">
                  Join ribuan usahawan Malaysia yang dah transform bisnes mereka dengan
                  GangNiaga ecosystem.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <ShimmerButton>
                    Start Free Today <ArrowRight className="h-5 w-5" />
                  </ShimmerButton>
                  <button className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all duration-300 hover:bg-white/10">
                    <MessageCircle className="h-5 w-5 text-gang-cyan" />
                    Talk to Sales
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FOOTER - Premium multi-column
      ═══════════════════════════════════════════════════════════ */}
      <footer className="relative z-10 border-t border-white/5 bg-gang-surface/30 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-20">
          <div className="grid gap-12 md:grid-cols-5">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gang-cyan to-gang-purple">
                  <span className="text-xl">🦅</span>
                </div>
                <span className="text-2xl font-bold tracking-tighter">
                  GANG<span className="text-gang-cyan">NIAGA</span>
                </span>
              </div>
              <p className="mt-4 text-sm text-text-slate max-w-xs">
                Ekosistem AI terhebat untuk usahawan Malaysia. Building the future of
                Malaysian tech entrepreneurship.
              </p>
              <div className="mt-6 flex gap-3">
                {[MessageCircle, Mail, Globe].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label={["WhatsApp", "Email", "Website"][i]}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-text-slate transition-all duration-300 hover:bg-gang-cyan hover:text-gang-midnight hover:scale-110"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-semibold text-text-titanium capitalize">{title}</h4>
                <ul className="mt-4 space-y-3">
                  {links.map((link, i) => (
                    <li key={i}>
                      <a
                        href={link.href}
                        className="text-sm text-text-slate transition-colors hover:text-gang-cyan"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
            <p className="text-sm text-text-dim">
              © 2026 GANGNIAGA. Made with 🔥 in Malaysia.
            </p>
            <p className="text-sm text-text-dim">
              Part of the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gang-cyan to-gang-purple font-medium">
                NiagaHub Consortium
              </span>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
