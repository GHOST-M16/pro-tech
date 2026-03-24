"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SiteFrame } from "@/components/site/SiteFrame";

export default function ContactPage() {
  return (
    <SiteFrame>
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-6 lg:grid-cols-2"
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <p className="font-display text-xs text-white/70">LOCATION</p>
            <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
              PRO TECH Performance Kuala Lumpur
            </h1>
            <p className="mt-4 text-sm leading-7 text-white/75">
              Seri Edaran Light Industrial Park, Kepong, Kuala Lumpur.
            </p>
            <a
              href="https://wa.me/60123456789?text=Hi%20PRO%20TECH%2C%20I%20want%20a%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-12 items-center rounded-full border border-red-300/25 bg-[linear-gradient(135deg,rgba(200,16,46,0.5),rgba(255,255,255,0.1))] px-5 text-sm font-semibold text-white shadow-[0_0_30px_-14px_rgba(255,48,79,0.9)]"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="relative min-h-72 rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.07),rgba(255,255,255,0.01))] p-6">
            <p className="font-display text-xs text-white/70">MAP PLACEHOLDER</p>
            <div className="mt-4 h-[260px] rounded-xl border border-dashed border-white/25 bg-black/35 p-4 text-sm text-white/55">
              Embedded Google Maps area
            </div>
          </div>
        </motion.div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Business Hours", value: "Mon-Sat, 10:00 AM - 7:00 PM" },
            { label: "Phone (Dummy)", value: "+60 12-345 6789" },
            { label: "Email (Dummy)", value: "hello@protechperformance.my" },
          ].map((info) => (
            <div
              key={info.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <p className="text-xs text-white/60">{info.label}</p>
              <p className="mt-2 text-sm font-semibold text-white">{info.value}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}

