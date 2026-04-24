import Navbar   from "@/components/Navbar";
import Hero     from "@/components/Hero";
import Ticker   from "@/components/Ticker";
import About    from "@/components/About";
import Services from "@/components/Services";
import Products from "@/components/Products";
import News     from "@/components/News";
import Footer   from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <Services />
      <Products />
      <News />
      <Footer />
    </main>
  );
}
