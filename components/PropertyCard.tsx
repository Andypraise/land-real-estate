"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    location: string;
    price: string;
    size: string;
    type: string;
    image: string;
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <motion.div
      whileHover={{ y: -7 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-2xl bg-white shadow-sm"
    >
      <div className="relative h-60 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-medium backdrop-blur">
          {property.type}
        </div>

        <div className="absolute bottom-4 right-4 rounded-full bg-[#24352d] px-4 py-2 text-sm font-medium text-white">
          {property.price}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-serif text-xl text-[#1e292d]">
          {property.title}
        </h3>

        <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
          <MapPin size={15} />
          {property.location}
        </div>

        <div className="my-5 flex items-center justify-between border-y border-gray-100 py-4 text-sm">
          <span>{property.size}</span>
          <span>Verified Land</span>
        </div>

        <Link
          href={`/properties/${property.id}`}
          className="flex items-center justify-between rounded-full bg-[#f0eee9] px-5 py-3 text-sm font-medium transition hover:bg-[#d99052] hover:text-white"
        >
          View Property
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </motion.div>
  );
}