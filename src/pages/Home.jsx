import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import ProjectsList from '../components/ProjectsList';
import Clients from '../components/Clients';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    // Le navigateur ne doit pas restaurer l'ancienne position de défilement :
    // au lancement, on arrive toujours en haut de la page.
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
          // On nettoie l'ancre de l'adresse : un rechargement repartira en haut,
          // au lieu de revenir à la section (ex. Partenaires).
          window.history.replaceState(null, '', window.location.pathname);
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <ProjectsList />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
