"use client";

import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="absolute left-0 right-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="relative z-[60] flex items-center gap-2 text-2xl font-semibold tracking-tight text-[#1d252b]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#24352d] text-white">
            H
          </span>

          <span>
            HULL<span className="font-light">PALACE</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 rounded-full bg-white/90 px-7 py-3 shadow-sm backdrop-blur-md md:flex">
          <Link href="/" className="nav-link">
            Home
          </Link>

          <Link href="/properties" className="nav-link">
            Properties
          </Link>

          <Link href="/about" className="nav-link">
            About
          </Link>

          <Link href="/contact" className="nav-link">
            Contact
          </Link>
        </div>

        {/* Desktop Button */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-full bg-[#d99052] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#c47b3e] md:flex"
        >
          Get Started
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="relative z-[60] rounded-full bg-white p-3 shadow-md transition-transform duration-300 md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <>
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
            />

            {/* Sliding Menu */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
              className="fixed left-0 top-0 z-50 h-screen w-[82%] max-w-sm bg-[#f7f5f1] px-7 pb-10 pt-28 shadow-2xl md:hidden"
            >

              {/* Menu Header */}
              <div className="mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c5783c]">
                  Hull Palace
                </p>

                <h2 className="mt-3 font-serif text-3xl text-[#202a2f]">
                  Find Your
                  <br />
                  <span className="italic">Perfect Property.</span>
                </h2>
              </div>

              {/* Links */}
              <div className="flex flex-col">

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <Link
                    onClick={closeMenu}
                    href="/"
                    className="mobile-nav-link"
                  >
                    <span>01</span>
                    Home
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Link
                    onClick={closeMenu}
                    href="/properties"
                    className="mobile-nav-link"
                  >
                    <span>02</span>
                    Properties
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <Link
                    onClick={closeMenu}
                    href="/about"
                    className="mobile-nav-link"
                  >
                    <span>03</span>
                    About
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Link
                    onClick={closeMenu}
                    href="/contact"
                    className="mobile-nav-link"
                  >
                    <span>04</span>
                    Contact
                  </Link>
                </motion.div>

              </div>

              {/* Bottom Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-10 left-7 right-7"
              >
                <Link
                  onClick={closeMenu}
                  href="/contact"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#24352d] px-6 py-4 font-medium text-white transition hover:bg-[#17221c]"
                >
                  Get Started
                  <ArrowUpRight size={17} />
                </Link>
              </motion.div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}