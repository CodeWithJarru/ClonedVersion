import Hero from "./components/Hero";
import RFAFE from "./components/RFAFE";
import About from "./components/About";
import Clients from "./components/Clients";
import Solutions from "./components/Solutions";
import Trust from "./components/Trust";
import Provide from "./components/Provide";
import ChooseUs from "./components/ChooseUs";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Quote from "./components/Quote";
import Contact from "./components/ContactUs";

export default function Home() {
  return (
    <div>
      <Hero />
      <RFAFE />
      <About />
      <Clients />
      <Solutions />
      <Trust />
      <Provide />
      <ChooseUs />
      <Testimonials />
      <Gallery />
      <Quote />
      <Contact />
    </div>
  );
}
