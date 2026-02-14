"use client"
import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="relative py-40 bg-[#09090B] overflow-hidden">

      {/* Animated Ambient Glow */}
      <motion.div
        className="absolute inset-0 flex justify-center pointer-events-none"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-[700px] h-[700px] bg-[#6E1A33] opacity-15 blur-[200px] rounded-full" />
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="relative text-center"
      >
        <h3 className="text-2xl md:text-3xl font-serif tracking-wide text-gray-300">
          Aged in Mumbai, India with{" "}
          <motion.span
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-[#C6A75E]"
          >
            love
          </motion.span>
        </h3>

        <div className="mt-10 text-xs tracking-[0.3em] text-gray-600">
          © {new Date().getFullYear()} PRAVINO™
        </div>
      </motion.div>

    </footer>
  )
}
