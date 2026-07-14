import Navbar from "../layouts/Navbar";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Courses from "../components/home/Courses";
import Gallery from "../components/home/Gallery";
import Placement from "../components/home/Placement";
import Testimonials from "../components/home/Testimonials";
import AdmissionCTA from "../components/home/AdmissionCTA";
import Contact from "../components/home/Contact";
import Footer from "../components/common/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <Courses />
      <Gallery />
      <Placement />
      <Testimonials />
      <AdmissionCTA />
      <Contact />
      <Footer />
    </>
  );
}

export default App;