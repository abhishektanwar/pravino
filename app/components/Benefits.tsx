"use client"
import { motion } from "framer-motion"

const benefits = [
  {
    value: "10g",
    label: "Plant-Based Protein",
    desc: "Integrated post-fermentation without altering taste."
  },
  {
    value: "90",
    label: "Calories Only",
    desc: "Crafted for performance-conscious indulgence."
  },
  {
    value: "0g",
    label: "Added Sugar",
    desc: "Pure fermentation. Nothing artificial."
  },
  {
    value: "100%",
    label: "Vegan & Gluten Free",
    desc: "Clean formulation for modern lifestyles."
  }
]

export default function Benefits() {
  return (
    <section className="relative py-40 px-6 bg-[#0E0E10]">

      <div className="text-center mb-24">
        <h2 className="text-5xl md:text-6xl font-serif tracking-wide">
          Designed For Modern Performance
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12">

        {benefits.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative text-center md:text-left"
          >
            {/* Large Value */}
            <div className="text-6xl font-serif text-[#C6A75E] mb-6">
              {item.value}
            </div>

            {/* Label */}
            <h3 className="text-xl font-medium mb-3">
              {item.label}
            </h3>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed">
              {item.desc}
            </p>

            {/* Divider for desktop */}
            {index !== benefits.length - 1 && (
              <div className="hidden md:block absolute top-1/2 right-[-24px] w-px h-24 bg-white/10 -translate-y-1/2" />
            )}
          </motion.div>
        ))}

      </div>
    </section>
  )
}
