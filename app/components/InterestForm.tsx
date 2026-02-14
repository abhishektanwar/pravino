"use client"
import { motion } from "framer-motion"
import { useState } from "react"
import { db } from "../firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"

export default function InterestForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  })

  const [errors, setErrors] = useState<any>({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors: any = {}

    if (!form.name.trim() || form.name.length < 2) {
      newErrors.name = "Please enter a valid name"
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email)) {
      newErrors.email = "Invalid email address"
    }

    const phoneRegex = /^[0-9]{10}$/
    if (!phoneRegex.test(form.phone)) {
      newErrors.phone = "Phone number must be 10 digits"
    }

    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    try {
      setLoading(true)

      await addDoc(collection(db, "earlyAccess"), {
        name: form.name,
        email: form.email,
        phone: form.phone,
        createdAt: serverTimestamp()
      })

      setSubmitted(true)
    } catch (error) {
      console.error("Error saving data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="early-access" className="relative py-56 bg-[#0B0B0D]">

      <div className="flex justify-center">
        <div className="w-[40vw] max-w-[650px] px-8 text-center">

          <h2 className="text-5xl md:text-6xl font-serif mb-10">
            Request Private Access
          </h2>

          {submitted ? (
            <div className="text-[#C6A75E] text-2xl">
              Welcome to PRAVINO™
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-12 text-left">

              {/* Name */}
              <div>
                <label className="block text-sm text-gray-400 mb-3">
                  FULL NAME
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/20 py-6 px-6 text-xl rounded-lg focus:border-[#C6A75E] outline-none"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-2">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-400 mb-3">
                  EMAIL ADDRESS
                </label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/20 py-6 px-6 text-xl rounded-lg focus:border-[#C6A75E] outline-none"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-2">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm text-gray-400 mb-3">
                  MOBILE NUMBER
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/20 py-6 px-6 text-xl rounded-lg focus:border-[#C6A75E] outline-none"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-2">{errors.phone}</p>
                )}
              </div>

              <div className="text-center pt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-16 py-4 bg-[#C6A75E] text-black text-sm tracking-widest hover:opacity-90 transition rounded-md disabled:opacity-50"
                >
                  {loading ? "SUBMITTING..." : "REQUEST INVITATION"}
                </button>
              </div>

            </form>
          )}
        </div>
      </div>
    </section>
  )
}
