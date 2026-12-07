import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Concerns } from "@/components/Concerns";
import { Bio } from "@/components/Bio";
import { Trichology } from "@/components/Trichology";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Trichology />
        <Concerns />
        <Bio />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
