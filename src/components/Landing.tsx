"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Github, Mail, Linkedin } from "lucide-react";

// ── Landing Page Component ───────────────────────────────────────────────
export default function Landing() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const y = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  const [particles] = useState(() =>
    Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      size: 3 + Math.random() * 6,
      x: Math.random() * 100,
      y: Math.random() * 100,
      speed: 0.2 + Math.random() * 0.8,
    }))
  );

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      particles.forEach((p) => {
        p.y += p.speed * 0.1;
        if (p.y > 105) p.y = -5;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [particles]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-hidden bg-neutral-950 text-white selection:bg-white/20"
    >
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px_circle_at_50%_-200px,rgba(80,80,255,0.15),transparent 60%)," +
            "radial-gradient(1000px_circle_at_20%_20%,rgba(255,120,80,0.10),transparent 60%)," +
            "radial-gradient(800px_circle_at_80%_80%,rgba(80,255,200,0.08),transparent 60%)",
        }}
      />

      {/* Mouse-following blob */}
      <motion.div
        style={{ x, y }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
      >
        <div className="h-72 w-72 rounded-full bg-gradient-to-tr from-indigo-500/30 via-fuchsia-400/25 to-emerald-400/25" />
      </motion.div>

      {/* Spotlight */}
      <motion.div
        style={{ x, y }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-96 w-96 rounded-full bg-white/5 shadow-[0_0_200px_100px_rgba(255,255,255,0.04)]" />
      </motion.div>

      {/* Particles */}
      {mounted && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full bg-white/15 backdrop-blur-[1px]"
              style={{
                width: p.size,
                height: p.size,
                left: `${p.x}%`,
                top: `${p.y}%`,
                boxShadow: "0 0 12px rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      )}

      {/* Navigation */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-10">
        <div className="flex items-center gap-3">

          <span className="text-lg font-semibold tracking-wide">
            Alex Hubson | Software Engineer
          </span>
        </div>
        <nav className="hidden gap-6 text-sm/none md:flex">
          <a href="#work" className="opacity-80 transition hover:opacity-100">
            Work
          </a>
          <a href="#about" className="opacity-80 transition hover:opacity-100">
            About
          </a>
          <a
            href="#contact"
            className="opacity-80 transition hover:opacity-100"
          >
            Contact
          </a>
        </nav>
      </header>

      {/* Sections */}
      <Hero />
      <Work />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

// ── Hero Section ───────────────────────────────
function Hero() {
  return (
    <section className="relative z-10 mx-auto max-w-4xl px-6 pb-24 pt-16 md:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md"
      >
        {/* Avatar + Name */}
        <div className="flex items-center gap-6">
          <img
            src="/images/avatar.png"
            alt="Alex Hubson"
            className="h-20 w-20 rounded-2xl object-cover ring-1 ring-white/10"
          />
          <div>
            <div className="text-sm uppercase tracking-widest text-white/60">
              Hello, I’m
            </div>
            <div className="text-2xl font-bold text-white">Alex</div>
            <div className="mt-1 bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-emerald-400 bg-clip-text text-lg font-semibold text-transparent">
              Senior Full-Stack & Web3 Engineer
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-6 space-y-4 text-base leading-relaxed text-white/70 md:text-lg">
          <p>
            Over 10 years of experience delivering scalable, high-performance applications. 
            Specialized in React, Next.js, TypeScript, Python/Django, and Web3.
          </p>
          <p>
            Built enterprise-grade blockchain dashboards, developed high-frequency arbitrage 
            trading bots, and engineered secure deployments with automation & CI/CD pipelines.
          </p>
          <p>
            Always focused on performance, security, and future-ready design, ensuring every 
            product is robust, efficient, and user-friendly.
          </p>
        </div>
      </motion.div>
    </section>
  );
}


// ── Work Section ───────────────────────────────
function Work() {
  const projects = [
    {
      title: "High-Frequency Arbitrage Bots",
      desc: "Developed advanced crypto trading bots in Python & Django with real-time arbitrage strategies, multi-exchange API integrations, and automated profit tracking.",
      tech: ["Python", "Django", "WebSockets", "Pandas"],
    },
    {
      title: "Blockchain Dashboard",
      desc: "Designed a scalable Web3 dashboard with TRC20 token integration, secure JWT auth, 2FA, and real-time transaction monitoring for financial institutions.",
      tech: ["Next.js", "TypeScript", "Web3.js", "PostgreSQL"],
    },
    {
      title: "AI-Powered Risk Analysis Platform",
      desc: "Built a platform to analyze crypto market risks using ML models, price prediction, and anomaly detection pipelines integrated with live trading data.",
      tech: ["Python", "TensorFlow", "FastAPI", "Docker"],
    },
    {
      title: "Linux Deployment Automation",
      desc: "Automated deployment pipelines on Ubuntu with Nginx, PM2, SSL, and CI/CD scripts for zero-downtime delivery across multiple production servers.",
      tech: ["Bash", "Docker", "Nginx", "PM2"],
    },
    {
      title: "Enterprise Portfolio Website",
      desc: "Developed a professional portfolio system with smooth animations, SEO optimization, blog integration, and dark/light theme toggle for enterprises.",
      tech: ["React", "Next.js", "Framer Motion", "TailwindCSS"],
    },
    {
      title: "Secure Payment Gateway",
      desc: "Created a payment processor with Web3 + fiat support, advanced fraud detection, and multi-signature wallet security for large-scale crypto transactions.",
      tech: ["Node.js", "Express", "Blockchain", "MongoDB"],
    },
  ];

  return (
    <section
      id="work"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center text-3xl font-bold md:text-4xl"
      >
        My <span className="text-indigo-400">Projects</span>
      </motion.h2>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="group rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-md transition hover:scale-[1.02]"
          >
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">
              {p.desc}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t, j) => (
                <span
                  key={j}
                  className="rounded-lg bg-white/10 px-2 py-1 text-xs text-white/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


// ── About Section ───────────────────────────────
function About() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-5xl px-6 py-24 md:py-32"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center text-3xl font-bold md:text-4xl"
      >
        About <span className="text-fuchsia-400">Me</span>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        viewport={{ once: true }}
        className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16"
      >
        <div className="flex justify-center">
          <img
            src="/images/avatar2.jpg"
            alt="Alex Hubson"
            className="h-52 w-52 rounded-3xl object-cover ring-2 ring-white/10 shadow-lg"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-base text-white/70 leading-relaxed md:text-lg">
            With over a decade of experience, I’ve architected{" "}
            <span className="text-white">scalable platforms</span>, developed{" "}
            <span className="text-white">blockchain trading systems</span>, and
            engineered <span className="text-white">real-time dashboards</span>{" "}
            for financial and enterprise applications.
          </p>

          <p className="mt-4 text-base text-white/70 leading-relaxed md:text-lg">
            My expertise bridges{" "}
            <span className="text-white">Python/Django back-end engineering</span>{" "}
            with modern front-end frameworks like{" "}
            <span className="text-white">React, Next.js, and TypeScript</span>,
            allowing me to deliver applications that are both robust and
            user-friendly.
          </p>

          <p className="mt-4 text-base text-white/70 leading-relaxed md:text-lg">
            I specialize in solving complex challenges—from{" "}
            <span className="text-white">high-frequency arbitrage bots</span> and{" "}
            <span className="text-white">automated Linux deployments</span> to{" "}
            <span className="text-white">secure authentication systems</span>.
            Every project is approached with a focus on{" "}
            <span className="text-white">performance, security, and design</span>.
          </p>

          <p className="mt-4 text-base text-white/70 leading-relaxed md:text-lg">
            Beyond code, I’m passionate about{" "}
            <span className="text-white">continuous learning</span> and{" "}
            <span className="text-white">sharing knowledge</span>, always seeking
            ways to push technology forward while building tools that people
            genuinely love to use.
          </p>
        </div>
      </motion.div>
    </section>
  );
}



// ── Contact Section ───────────────────────────────
function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-4xl px-6 py-24 md:py-32 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold md:text-4xl"
      >
        Get In <span className="text-emerald-400">Touch</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="mt-6 text-white/70 md:text-lg"
      >
        Interested in collaborating? Feel free to reach out via email or socials below.
      </motion.p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <CTA
          href="mailto:alexhubson82@gmail.com"
          icon={<Mail className="h-4 w-4" />}
          variant="primary"
        >
          Email Me
        </CTA>
        <CTA
          href="https://github.com/alexhubson82-sudo"
          icon={<Github className="h-4 w-4" />}
          variant="secondary"
        >
          GitHub
        </CTA>
        <CTA
          href="https://linkedin.com"
          icon={<Linkedin className="h-4 w-4" />}
          variant="ghost"
        >
          LinkedIn
        </CTA>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────
function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-white/5 backdrop-blur-sm py-8 text-center text-sm text-white/60">
      © {new Date().getFullYear()} Alex Hubson. All rights reserved.
    </footer>
  );
}

// ── UI Components ───────────────────────────────
function CTA({
  children,
  href,
  icon,
  variant = "primary",
}: {
  children: React.ReactNode;
  href: string;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-white/30";
  const styles = {
    primary: "bg-white text-black hover:bg-white/90",
    secondary: "bg-white/10 text-white hover:bg-white/20",
    ghost: "bg-transparent text-white/80 hover:text-white",
  } as const;
  return (
    <a className={`${base} ${styles[variant]}`} href={href}>
      {icon}
      <span>{children}</span>
    </a>
  );
}

function FoxBadge() {
  return (
    <div className="relative flex items-center gap-4">
      <img
        src="/images/avatar.png"
        alt="Alex Hubson"
        className="h-20 w-20 rounded-2xl object-cover ring-1 ring-white/10"
      />
      <div>
        <div className="text-sm uppercase tracking-widest text-white/60">
          Hello, I’m
        </div>
        <div className="text-2xl font-bold">Alex Hubson</div>
      </div>
    </div>
  );
}


