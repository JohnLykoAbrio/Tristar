import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Products from "@/components/Products";
import Plantations from "@/components/Plantations";
import News from "@/components/News";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Ticker from "@/components/Ticker";

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Ticker />

      <About />
      <Services />
      <Products />

      {/* ✅ ADD THIS */}
      <Plantations />

      <News />
      <Footer />
    </main>
  );
}