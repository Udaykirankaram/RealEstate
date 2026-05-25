import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Properties from "@/components/Properties";
import Cities from "@/components/Cities";
import Agents from "@/components/Agents";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <Hero />
      <Properties />
      <Cities />
      <Agents />
      <Testimonials />
      <Contact />

      <Footer />
    </>
  );
}