"use client"
import { motion } from "framer-motion"
import Image from "next/image"

export default function ProductShowcase() {
  return (
    <section className="relative py-64 bg-black overflow-hidden">

      {/* Subtle Ambient Light */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-[900px] h-[900px] bg-[#6E1A33] opacity-15 blur-[250px] rounded-full" />
      </div>

      <div className="relative max-w-5xl mx-auto text-center px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-serif leading-tight tracking-wide"
        >
          Indulgence.
          <br />
          Engineered.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed"
        >
          A heritage fermentation refined through functional science.
          PRAVINO introduces a new category — performance wine.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          viewport={{ once: true }}
          className="relative mt-28 flex justify-center"
        >
          <div className="relative w-[380px] h-[720px]">
            <Image
              src="/bottle-center.png"
              alt="PRAVINO Bottle"
              fill
              className="object-contain drop-shadow-[0_100px_120px_rgba(0,0,0,0.9)]"
              priority
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
