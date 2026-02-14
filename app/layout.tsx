import "./globals.css"
import { Playfair_Display, Inter } from "next/font/google"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"]
})

const inter = Inter({
  subsets: ["latin"]
})

export const metadata = {
  title: "PRAVINO™ | Performance Wine",
  description:
    "The world’s first protein-infused wine engineered for modern living."
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0E0E10] text-[#F4F4F4]`}>
        {children}
      </body>
    </html>
  )
}
