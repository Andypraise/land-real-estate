"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PropertyCard from "./PropertyCard";
import { properties } from "@/data/properties";

export default function FeaturedProperties() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"
      >
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#c5783c]">
            Featured Properties
          </p>

          <h2 className="font-serif text-4xl text-[#202a2f] md:text-5xl">
            Find Land Worth
            <br />
            <span className="italic">Investing In.</span>
          </h2>
        </div>

        <Link
          href="/properties"
          className="text-sm font-semibold underline underline-offset-4"
        >
          View All Properties
        </Link>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {properties.map((property, index) => (
          <motion.div
            key={property.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
          >
            <PropertyCard property={property} />
          </motion.div>
        ))}
      </div>

    </section>
  );
}