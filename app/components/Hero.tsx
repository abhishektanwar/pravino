"use client"
import Image from "next/image"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      <Image
        src="/hero.jpeg"
        alt="Luxury Wine"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/40" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <h1 className="text-6xl md:text-8xl font-serif tracking-wide">
          PRAVINO™
        </h1>

        <p className="mt-6 mb-6 text-xl md:text-2xl text-gray-300">
          Performance. Refined.
        </p>

        <a className="mt-12 px-10 py-4 bg-[#6E1A33] hover:bg-[#8A2242] transition rounded-full text-lg tracking-widest" href="#early-access">
          JOIN THE FOUNDING CIRCLE
        </a>
      </motion.div>

    </section>
  )
}
