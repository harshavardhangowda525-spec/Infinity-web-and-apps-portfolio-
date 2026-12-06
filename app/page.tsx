import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Services from "@/components/site/Services";
import Work from "@/components/site/Work";
import Process from "@/components/site/Process";
import Testimonial from "@/components/site/Testimonial";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <a className="skip" href="#services">Skip to content</a>
      <Hero />
      <main>
        <Marquee />
        <Services />
        <Work />
        <Process />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
