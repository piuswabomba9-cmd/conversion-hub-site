import { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import CaseStudies from './components/sections/CaseStudies';
import Blog from './components/sections/Blog';
import Team from './components/sections/Team';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import { Toaster } from './components/ui/sonner';

function App() {
  useEffect(() => {
    document.title = "KMIAC ( KENYA MANAGING AND ARTIFICIAL INTELLIGENCE COUNCIL)";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CaseStudies />
        <Blog />
        <Team />
        <Contact />
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}

export default App;