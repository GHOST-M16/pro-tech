"use client";

import { motion } from "framer-motion";
import { Film, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { SiteFrame } from "@/components/site/SiteFrame";

const services = [
  {
    title: "Paint Protection Film (PPF)",
    text: "Self-healing technology to keep your factory paint flawless.",
    icon: Film,
  },
  {
    title: "Vinyl Wrapping",
    text: "Change your color, express your style. Infinite finishes from satin to chrome.",
    icon: Layers3,
  },
  {
    title: "Ceramic Coating",
    text: "9H Hardness. Extreme hydrophobicity and mirror-like shine.",
    icon: Sparkles,
  },
  {
    title: "Security Tinting",
    text: "Heat rejection and privacy without compromising clarity.",
    icon: ShieldCheck,
  },
];

export default function ServicesPage() {
  return (
    <SiteFrame>
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-10">
        <p className="font-display text-xs text-white/70">SIGNATURE SERVICES</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
          Protection packages built for perfection.
        </h1>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
            >
              <service.icon className="h-5 w-5 text-[var(--brand-red-soft)]" />
              <h3 className="mt-4 text-lg font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">{service.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { title: "PPF Package", detail: "From RM 5,800", note: "5-year warranty" },
            { title: "Wrap Package", detail: "From RM 7,200", note: "Satin, gloss, matte" },
            { title: "Coating Package", detail: "From RM 1,600", note: "9H multi-layer system" },
          ].map((plan) => (
            <div
              key={plan.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <p className="text-sm text-white/70">{plan.title}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{plan.detail}</p>
              <p className="mt-2 text-xs text-red-200/90">{plan.note}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}

