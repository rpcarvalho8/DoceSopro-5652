import { useEffect } from "react";
import { Nav } from "../components/Nav";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Services } from "../components/Services";
import { Gallery } from "../components/Gallery";
import { Availability } from "../components/Availability";
import { Testimonials } from "../components/Testimonials";
import { FAQ } from "../components/FAQ";
import { Marketing } from "../components/Marketing";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { ChatWidget } from "../components/ChatWidget";
import { useReveal } from "../components/useReveal";

export default function Index() {
  useReveal();

  // Seed initial data
  useEffect(() => {
    fetch("/api/seed", { method: "POST" }).catch(() => {});
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Availability />
      <Testimonials />
      <FAQ />
      <Marketing />
      <Contact />
      <Footer />
      <ChatWidget />
    </>
  );
}
