"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SiteFrame } from "@/components/site/SiteFrame";

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <SiteFrame>
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8"
        >
          <p className="font-display text-xs text-white/70">BOOKING</p>
          <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
            Request your treatment consultation.
          </h1>

          <form
            className="mt-8 grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <label className="flex flex-col gap-2 text-sm text-white/80">
              Vehicle Model
              <input
                required
                placeholder="e.g. Lamborghini Huracan"
                className="h-12 rounded-xl border border-white/12 bg-black/40 px-4 outline-none placeholder:text-white/35 focus:border-white/40"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-white/80">
              Desired Treatment
              <select
                required
                defaultValue=""
                className="h-12 rounded-xl border border-white/12 bg-black/40 px-4 outline-none focus:border-white/40"
              >
                <option value="" disabled>
                  Choose one
                </option>
                <option value="ppf">PPF</option>
                <option value="wrap">Wrap</option>
                <option value="coating">Coating</option>
                <option value="tinting">Tinting</option>
              </select>
            </label>
            <button
              type="submit"
              className="sm:col-span-2 inline-flex h-12 items-center justify-center rounded-xl border border-red-300/30 bg-[linear-gradient(135deg,rgba(200,16,46,0.9),rgba(255,48,79,0.85))] text-sm font-semibold text-white transition hover:brightness-110"
            >
              Get My Quote
            </button>
          </form>

          {submitted ? (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
              <CheckCircle2 className="h-4 w-4" />
              Request sent. We&apos;ll contact you shortly.
            </div>
          ) : null}

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { title: "Consultation Time", value: "15 - 20 mins" },
              { title: "Response Speed", value: "< 30 mins (working hours)" },
              { title: "Deposit (Dummy)", value: "RM 300 secure slot" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-black/30 p-4"
              >
                <p className="text-xs text-white/60">{item.title}</p>
                <p className="mt-2 text-sm font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </SiteFrame>
  );
}

