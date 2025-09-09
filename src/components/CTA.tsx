"use client";

import React from "react";
import { motion } from "framer-motion";

type CTAProps = {
  children: React.ReactNode;
  href: string;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export default function CTA({ children, href, icon, variant = "primary" }: CTAProps) {
  const base =
    "inline-flex items-center gap-2 rounded-2xl px-5 py-2 font-medium text-sm transition-transform transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/30";

  const styles = {
    primary:
      "bg-white text-black hover:bg-white/90 shadow-md hover:shadow-lg",
    secondary:
      "bg-white/10 text-white hover:bg-white/20 shadow-inner hover:shadow-md",
    ghost:
      "bg-transparent text-white/80 hover:text-white hover:scale-105",
  } as const;

  return (
    <motion.a
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      href={href}
      className={`${base} ${styles[variant]}`}
    >
      {icon}
      <span>{children}</span>
    </motion.a>
  );
}
