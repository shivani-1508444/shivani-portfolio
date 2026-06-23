import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar/Navbar';
import Footer from './components/layout/Footer/Footer';
import Loader from './components/ui/Loader/Loader';
import CustomCursor from './components/ui/CustomCursor/CustomCursor';
import Hero from './components/sections/Hero/Hero';
import About from './components/sections/About/About';
import TechStack from './components/sections/TechStack/TechStack';
import Projects from './components/sections/Projects/Projects';
import BackendShowcase from './components/sections/BackendShowcase/BackendShowcase';
import Experience from './components/sections/Experience/Experience';
import GithubDashboard from './components/sections/GithubDashboard/GithubDashboard';
import Certifications from './components/sections/Certifications/Certifications';
import Services from './components/sections/Services/Services';
import Testimonials from './components/sections/Testimonials/Testimonials';
import Contact from './components/sections/Contact/Contact';
import './styles/global.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for initial animations
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <CustomCursor />
      {loading ? (
        <Loader />
      ) : (
        <div className="app-container">
          <Navbar />
          <main>
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <BackendShowcase />
            <Experience />
            <GithubDashboard />
            <Certifications />
            <Services />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
