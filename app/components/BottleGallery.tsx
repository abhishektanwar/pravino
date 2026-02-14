// "use client"

// import { motion } from "framer-motion"
// import Image from "next/image"
// import { useRef } from "react"

// const bottles = [
//   "/bottle-left.png",
//   "/bottle-center.png",
//   "/bottle-right.png",
// ]

// export default function BottleGallery() {
//   const containerRef = useRef<HTMLDivElement>(null)

//   return (
//     <section className="relative w-full py-40 bg-[#0E0E10] overflow-hidden">

//       {/* Heading */}
//       <div className="text-center mb-20">
//         <h2 className="text-5xl md:text-6xl font-serif tracking-wide">
//           The Collection
//         </h2>
//       </div>

//       {/* Carousel Wrapper */}
//       <div className="relative w-full overflow-hidden">

//         <motion.div
//           ref={containerRef}
//           className="flex gap-20 cursor-grab active:cursor-grabbing"
//           drag="x"
//           dragConstraints={{ left: -800, right: 0 }}
//           animate={{ x: ["0%", "-50%"] }}
//           transition={{
//             repeat: Infinity,
//             duration: 20,
//             ease: "linear"
//           }}
//         >
//           {[...bottles, ...bottles].map((src, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.1 }}
//               className="relative w-[250px] h-[550px] flex-shrink-0"
//             >
//               <Image
//                 src={src}
//                 alt="PRAVINO Bottle"
//                 fill
//                 className="object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]"
//                 priority
//               />
//             </motion.div>
//           ))}
//         </motion.div>

//       </div>

//     </section>
//   )
// }

"use client"

import useEmblaCarousel from "embla-carousel-react"
import { useEffect, useState, useCallback } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

const bottles = [
  { src: "/bottle-left.png", name: "Cabernet Performance" },
  { src: "/bottle-center.png", name: "Reserve Blend" },
  { src: "/bottle-right.png", name: "Noir Elite" },
]

export default function BottleGallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    dragFree: false,
  })

  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on("select", onSelect)
    onSelect()

    // Autoplay
    const autoplay = setInterval(() => {
      emblaApi.scrollNext()
    }, 4000)

    return () => clearInterval(autoplay)
  }, [emblaApi, onSelect])

  return (
    <section className="relative py-40 bg-[#0E0E10] overflow-hidden">

      {/* Glow Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] bg-[#6E1A33] blur-[200px] opacity-30 rounded-full" />
      </div>

      <div className="text-center mb-20 relative z-10">
        <h2 className="text-5xl md:text-6xl font-serif tracking-wide">
          The Collection
        </h2>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden relative z-10" ref={emblaRef}>
        <div className="flex">

          {bottles.map((bottle, index) => {
            const isActive = index === selectedIndex

            return (
              <div
                key={index}
                className="flex-[0_0_70%] md:flex-[0_0_40%] flex justify-center"
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.15 : 0.85,
                    rotateY: isActive ? 0 : index < selectedIndex ? 20 : -20,
                    opacity: isActive ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.6 }}
                  className="relative w-[260px] h-[600px] cursor-pointer"
                  onClick={() => emblaApi?.scrollTo(index)}
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: 1000,
                  }}
                >
                  <Image
                    src={bottle.src}
                    alt={bottle.name}
                    fill
                    className="object-contain drop-shadow-[0_50px_80px_rgba(0,0,0,0.8)]"
                    priority
                  />
                </motion.div>
              </div>
            )
          })}

        </div>
      </div>

      {/* Product Name Display */}
      <motion.div
        key={selectedIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mt-16 text-xl text-gray-300 relative z-10"
      >
        {bottles[selectedIndex].name}
      </motion.div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-4 mt-8 relative z-10">
        {bottles.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === selectedIndex
                ? "bg-[#C6A75E]"
                : "bg-gray-600"
            }`}
          />
        ))}
      </div>

    </section>
  )
}
