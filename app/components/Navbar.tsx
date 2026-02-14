"use client"
import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-xl tracking-[0.4em] font-semibold">
          PRAVINO™
        </h1>

          <a className="px-6 py-2 border border-[#C6A75E] text-[#C6A75E] hover:bg-[#C6A75E] hover:text-black transition rounded-full"  href="#early-access">
            Early Access
          </a>
      </div>
    </nav>
  )
}
