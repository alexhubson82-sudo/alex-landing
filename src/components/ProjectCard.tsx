"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

type ProjectCardProps = {
  title: string;
  desc: string;
  tag: string;
};

export default function ProjectCard({ title, desc, tag }: ProjectCardProps) {
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 transition-all hover:bg-white/10 hover:shadow-2xl"
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: hover
            ? "radial-gradient(400px circle at 50% 50%, rgba(255,255,255,0.08), transparent 70%)"
            : "transparent",
        }}
        transition={{ duration: 0.4 }}
      />

      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-white/75">{desc}</p>
      <div className="mt-4 text-xs text-white/50">{tag}</div>
    </motion.div>
  );
}
