import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Empowerment from './components/Empowerment';
import Features from './components/Features';
import Courses from './components/Courses';
import About from './components/About';
import Testimonials from './components/Testimonials';
import DemoClass from './components/DemoClass';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Disable automatic scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Force scroll to top immediately
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, []);

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Empowerment />
      <Courses />
      <Features />
      <About />
      <Testimonials />
      <DemoClass />
      <Footer />
    </div>
  );
}

export default App;
