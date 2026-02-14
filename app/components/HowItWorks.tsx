"use client"
import { motion } from "framer-motion"

const steps = [
  {
    title: "Fermentation",
    desc: "Traditional grape fermentation preserves the integrity of aroma, structure, and depth."
  },
  {
    title: "Integration",
    desc: "A precision protein infusion calibrated to maintain clarity and mouthfeel."
  },
  {
    title: "Validation",
    desc: "Every batch is stability-tested to ensure balance, texture, and performance."
  }
]

export default function HowItWorks() {
  return (
    <section className="relative py-64 bg-[#0E0E10]">

      <div className="max-w-4xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-serif text-center mb-32"
        >
          The Process
        </motion.h2>

        <div className="space-y-32">

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-[#C6A75E] text-sm tracking-[0.4em] mb-6">
                0{index + 1}
              </div>

              <h3 className="text-4xl md:text-5xl font-serif mb-8">
                {step.title}
              </h3>

              <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
