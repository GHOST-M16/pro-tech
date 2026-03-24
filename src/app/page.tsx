"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SiteFrame } from "@/components/site/SiteFrame";

export default function Home() {
  return (
    <SiteFrame>
      <main id="top">
        <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(1000px_circle_at_75%_20%,rgba(216,216,216,0.15),transparent_45%),radial-gradient(850px_circle_at_18%_30%,rgba(200,16,46,0.24),transparent_50%),linear-gradient(to_bottom,rgba(10,10,10,0.2),rgba(5,5,5,0.95))]" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-35" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-10"
          >
            <p className="font-display text-xs text-white/80">
              LUXURY DETAILING STUDIO • KUALA LUMPUR
            </p>
            <h1 className="mt-6 max-w-5xl text-balance font-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
              KL&apos;s Elite Surface Protection.
            </h1>
            <p className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg">
              Unrivaled Gloss. Ultimate Protection. Your Car, Reimagined.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-red-300/20 bg-[linear-gradient(135deg,rgba(200,16,46,0.28),rgba(255,255,255,0.06))] px-6 text-sm font-semibold tracking-wide text-white hover:bg-[linear-gradient(135deg,rgba(200,16,46,0.38),rgba(255,255,255,0.08))]"
              >
                Explore Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/booking"
                className="inline-flex h-12 items-center justify-center rounded-full border border-transparent bg-white text-sm font-semibold tracking-wide text-black hover:bg-white/90"
              >
                Reserve a Slot
              </Link>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-10">
          <div className="mb-10">
            <p className="font-display text-xs text-white/70">QUICK ACCESS</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Browse each page separately.
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Services Page", href: "/services" },
              { title: "Portfolio Page", href: "/portfolio" },
              { title: "Booking Page", href: "/booking" },
              { title: "Contact Page", href: "/contact" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
              >
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Dedicated page with focused content and CTA.
                </p>
                <Link
                  href={item.href}
                  className="mt-5 inline-flex text-sm font-semibold text-red-300 hover:text-red-200"
                >
                  Open page <ArrowRight className="ml-1 mt-0.5 h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-10">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Cars Detailed", value: "1,250+" },
              { label: "Average Rating", value: "4.9 / 5" },
              { label: "Warranty Coverage", value: "Up to 8 Years" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <p className="text-xs tracking-wide text-white/65">{stat.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
