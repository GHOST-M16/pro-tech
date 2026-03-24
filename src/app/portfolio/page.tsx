"use client";

import { motion } from "framer-motion";
import { SiteFrame } from "@/components/site/SiteFrame";

const images = [
  "photo-1541348263662-e068662d82af",
  "photo-1542362567-b07e54358753",
  "photo-1552519507-da3b142c6e3d",
  "photo-1494905998402-395d579af36f",
  "photo-1503736334956-4c8f8e92946d",
  "photo-1580273916550-e323be2ae537",
  "photo-1606664515524-ed2f786a0bd6",
  "photo-1617654112368-307921291f42",
];

export default function PortfolioPage() {
  return (
    <SiteFrame>
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-10">
        <p className="font-display text-xs text-white/70">RECENT TRANSFORMATIONS</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
          Gloss, depth, and detail.
        </h1>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((id, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-white/10"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80)`,
                }}
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            {
              car: "Ferrari 488 GTB",
              service: "Full Front PPF + Ceramic Topcoat",
              delivery: "Completed in 2 days",
            },
            {
              car: "Mercedes G63 AMG",
              service: "Satin Black Wrap + Security Tint",
              delivery: "Completed in 4 days",
            },
          ].map((item) => (
            <div
              key={item.car}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <p className="text-xs text-white/65">Dummy case study</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.car}</h3>
              <p className="mt-2 text-sm text-white/75">{item.service}</p>
              <p className="mt-2 text-sm text-red-200/90">{item.delivery}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}

