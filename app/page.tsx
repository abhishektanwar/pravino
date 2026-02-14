import Benefits from "./components/Benefits";
import BottleGallery from "./components/BottleGallery";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import InterestForm from "./components/InterestForm";
import Navbar from "./components/Navbar";
import ProductShowcase from "./components/ProductShowcase";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BottleGallery />
      <Benefits />
      <ProductShowcase />
      <HowItWorks />
      <InterestForm />
      <Footer />
    </>
  )
}
