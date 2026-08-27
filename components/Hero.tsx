"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[700px] overflow-hidden">

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90')",
        }}
      />

      <div className="absolute inset-0 bg-white/55" />

      <div className="relative mx-auto flex min-h-[700px] max-w-7xl items-center px-6 pt-24 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="mb-5 flex items-center gap-2 text-sm font-medium text-[#d0783b]">
            <MapPin size={17} />
            Premium Land & Property
          </div>

          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-[#1e272c] md:text-7xl">
            Build Your
            <br />
            <span className="italic">Dream Future</span>
            <br />
            On The Right Land.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-gray-700 md:text-lg">
            Discover verified lands and premium properties in carefully
            selected locations designed for living, business and investment.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/properties"
              className="group flex items-center gap-2 rounded-full bg-[#d99052] px-7 py-4 font-medium text-white transition hover:-translate-y-1 hover:bg-[#c47b3e]"
            >
              Explore Properties
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-[#1d252b]/20 bg-white/80 px-7 py-4 font-medium backdrop-blur-sm transition hover:bg-white"
            >
              Talk to an Agent
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}