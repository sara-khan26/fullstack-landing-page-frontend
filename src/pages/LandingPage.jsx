import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Clients from "../components/Clients";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";
import Hero from "../components/hero";
import About from "../components/about";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />

      <Projects />
      <Clients />

      <Footer/>
    </>
  );
};

export default LandingPage;
