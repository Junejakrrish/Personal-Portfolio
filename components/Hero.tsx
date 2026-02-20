"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  const words = ["Finance", "AI", "Music", "Startups"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">

      {/* Animated Headline */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
        Enlighten me with{" "}
        <AnimatePresence mode="wait">
          <motion.span
            key={words[index]}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="text-yellow-500"
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </h1>

      {/* Name Line */}
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-200 mb-4">
        Hi, I’m{" "}
        <span className="text-yellow-500 font-bold">
          Krrish Juneja.
        </span>
      </h2>

      {/* Description */}
      <p className="text-gray-400 text-lg max-w-2xl mb-8">
        A finance enthusiast with a technical backbone and a drive to
        build impactful solutions and explore new opportunities.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">
        
        {/* About Button */}
        <Link href="/about">
          <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition duration-300">
            About Me
          </button>
        </Link>

        {/* Contact Button */}
        <Link href="/contact">
          <button className="border border-white/20 px-6 py-3 rounded-lg hover:scale-105 transition duration-300">
            Contact Me
          </button>
        </Link>

      </div>

    </section>
  );
}

