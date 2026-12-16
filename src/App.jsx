import "./App.css";
import CallToAction from "./components/CallToAction.jsx";
import Ecosystem from "./components/Ecosystem.jsx";
import Features from "./components/Features.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Specialties from "./components/Specialties.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Specialties />
        <Ecosystem />
        <Features />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

export default App;
