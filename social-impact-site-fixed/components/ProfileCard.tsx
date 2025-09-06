"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Link } from "lucide-react";

export default function ProfileCard() {
  return (
    <section className="bg-white/80 mt-16 border-y">
      <div className="mx-auto max-w-6xl px-6 py-12 grid md:grid-cols-[160px_1fr] gap-6 items-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="relative w-40 h-40 rounded-2xl overflow-hidden border shadow bg-white">
          <Image src="/profile.svg" alt="Foto Profil" fill className="object-cover" />
        </motion.div>
        <div>
          <span className="code-tag">Tentang Penulis</span>
          <h3 className="mt-2 text-2xl font-bold">Nama Anda</h3>
          <p className="mt-2 text-neutral-700 max-w-2xl">
            Tulis bio singkat Anda di sini. Misalnya: Peneliti kebijakan publik dan pengembang web yang mengeksplorasi persimpangan
            teknologi, komunikasi politik, dan partisipasi warga.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <a href="mailto:you@example.com" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-neutral-50">
              <Mail className="w-4 h-4" />
              you@example.com
            </a>
            <a href="https://your-link.com" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-neutral-50">
              <Link className="w-4 h-4" />
              your-link.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
