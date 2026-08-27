"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { properties } from "@/data/properties";

export default function LatestListings() {
  return (
    <section className="relative overflow-hidden bg-[#29342e] py-24 text-white">

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="absolute inset-0 bg-[#29342e]/80" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_2fr]">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#e3a267]">
              Latest Listings
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Opportunities
              <br />
              <span className="italic">You Should not Miss.</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
              Explore some of our newest land opportunities available for
              immediate purchase and investment.
            </p>

            <Link
              href="/properties"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#d99052] px-6 py-3 text-sm font-medium transition hover:bg-[#c47b3e]"
            >
              Explore Listings
              <ArrowRight size={17} />
            </Link>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {properties.slice(0, 3).map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="overflow-hidden rounded-2xl bg-white text-[#1e292d]"
              >
                <img
                  src={property.image}
                  alt={property.title}
                  className="h-48 w-full object-cover"
                />

                <div className="p-5">
                  <div className="flex items-center gap-1 text-xs text-green-700">
                    <CheckCircle2 size={14} />
                    Verified
                  </div>

                  <h3 className="mt-2 font-serif text-xl">
                    {property.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {property.location}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-semibold">{property.price}</span>

                    <Link
                      href={`/properties/${property.id}`}
                      className="rounded-full bg-[#d99052] px-4 py-2 text-xs text-white"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}