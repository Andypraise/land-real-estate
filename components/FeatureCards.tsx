"use client";

import { motion } from "framer-motion";
import { Building2, Map, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Premium Locations",
    text: "Land in carefully selected locations with strong growth potential.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Properties",
    text: "We help you find legitimate properties with proper documentation.",
  },
  {
    icon: Map,
    title: "Investment Ready",
    text: "Choose locations positioned for future development and value.",
  },
];

export default function FeatureCards() {
  return (
    <section className="relative z-10 mx-auto -mt-1 max-w-6xl px-5">
      <div className="grid gap-4 md:grid-cols-3">

        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              whileHover={{ y: -8 }}
              className="rounded-2xl bg-white p-6 shadow-xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3e8dd] text-[#bd6e36]">
                <Icon size={23} />
              </div>

              <h3 className="font-serif text-xl text-[#1f292e]">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {feature.text}
              </p>

              <button className="mt-5 rounded-full bg-gray-100 px-5 py-2 text-xs font-medium transition hover:bg-gray-200">
                Learn More
              </button>
            </motion.div>
          );
        })}

      </div>
    </section>
  );
}