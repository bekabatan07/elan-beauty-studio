import { useState } from "react";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Services } from "./components/sections/Services";
import { About } from "./components/sections/About";
import { Team } from "./components/sections/Team";
import { Gallery } from "./components/sections/Gallery";
import { Booking } from "./components/sections/Booking";
import { Testimonials } from "./components/sections/Testimonials";
import { Contact } from "./components/sections/Contact";

function App() {
  const [prefill, setPrefill] = useState({ serviceId: "", token: 0 });

  const handleSelectService = (serviceId: string) => {
    setPrefill((current) => ({ serviceId, token: current.token + 1 }));
  };

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[120] -translate-y-[160%] bg-ink px-5 py-3 text-[10px] uppercase tracking-[0.22em] text-cream transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Services onSelectService={handleSelectService} />
        <About />
        <Team />
        <Gallery />
        <Booking prefill={prefill} />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
