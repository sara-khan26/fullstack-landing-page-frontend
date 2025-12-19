import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Clients from "../components/Clients";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import About from "../components/About";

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
