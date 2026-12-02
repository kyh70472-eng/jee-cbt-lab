import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Story from "@/components/Story";
import Experience from "@/components/Experience";
import Schedule from "@/components/Schedule";
import Socials from "@/components/Socials";
import Gallery from "@/components/Gallery";
import Films from "@/components/Films";
import ClosingCTA from "@/components/ClosingCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Experience />
        <Schedule />
        <Socials />
        <Gallery />
        <Films />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
