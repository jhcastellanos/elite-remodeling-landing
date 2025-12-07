import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Coverage from "@/components/Coverage";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Coverage />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
