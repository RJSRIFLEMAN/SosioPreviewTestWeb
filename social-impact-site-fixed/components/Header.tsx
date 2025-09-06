"use client";
import { motion } from "framer-motion";
import { Megaphone, Network } from "lucide-react";

export default function Header() {
  return (
    <header className="gradient-header relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-start justify-between gap-6"
        >
          <div>
            <span className="code-tag">Tema</span>
            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight">
              Dampak Media Sosial pada Opini Publik & Demokrasi
            </h1>
            <p className="mt-4 max-w-2xl text-sm md:text-base text-neutral-600">
              Eksplorasi bagaimana algoritma, arsitektur platform, dan dinamika partisipasi warga membentuk ruang publik digital pasca reformasi.
            </p>
          </div>
          <motion.div
            initial={{ rotate: -10, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="hidden md:flex items-center gap-3 bg-white/80 backdrop-blur p-3 rounded-2xl shadow-lg animate-glow"
          >
            <Megaphone className="w-6 h-6 text-accent" />
            <Network className="w-6 h-6 text-primary" />
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
