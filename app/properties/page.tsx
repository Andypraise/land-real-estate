"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";

export default function PropertiesPage() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? properties
      : properties.filter((property) => property.type === filter);

  return (
    <>
   

      <main className="bg-[#f7f5f1] pt-32">

        <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c5783c]">
              Our Properties
            </p>

            <h1 className="mt-3 font-serif text-5xl text-[#202a2f] md:text-6xl">
              Find Your
              <br />
              <span className="italic">Perfect Land.</span>
            </h1>

            <p className="mt-5 max-w-xl text-gray-500">
              Browse our collection of verified residential and commercial
              land opportunities.
            </p>
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-3">
            {["All", "Residential Land", "Commercial Land"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-5 py-3 text-sm transition ${
                  filter === item
                    ? "bg-[#24352d] text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((property, index) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        </section>

      </main>

      
    </>
  );
}