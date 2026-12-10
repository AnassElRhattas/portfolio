import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Accueil', id: 'hero' },
  { name: 'À Propos', id: 'about' },
  { name: 'Compétences', id: 'skills' },
  { name: 'Parcours', id: 'resume' },
  { name: 'Projets', id: 'projects' },
  { name: 'Partenaires', id: 'clients' },
  { name: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Surligne le lien de la section actuellement visible
  useEffect(() => {
    if (!isHomePage) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHomePage]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (!isHomePage) return;
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'nav-glass py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group" aria-label="Retour à l'accueil">
            <img
              src="/assets/logo.png"
              alt="Logo AE"
              className={`object-contain mix-blend-multiply transition-all duration-300 group-hover:scale-110 ${scrolled ? 'h-11 w-11' : 'h-14 w-14 scale-110'}`}
            />
            <span className="text-2xl font-bold tracking-tighter text-dark ml-1">EL RHATTAS<span className="text-secondary">.</span></span>
          </Link>

          <div className="hidden md:flex space-x-8 items-center">
            {isHomePage ? (
              navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className={`nav-link font-medium transition-colors ${
                    activeSection === link.id ? 'nav-link-active text-secondary' : 'text-gray-600 hover:text-secondary'
                  }`}
                >
                  {link.name}
                </button>
              ))
            ) : (
              <Link to="/" className="nav-link text-gray-600 hover:text-secondary font-medium transition-colors">
                Retour à l'accueil
              </Link>
            )}
            <a href="mailto:anasselrhattas7@gmail.com" className="px-5 py-2.5 rounded-full bg-secondary text-white font-semibold hover:bg-emerald-600 shadow-lg shadow-secondary/30 transition transform hover:-translate-y-0.5">
              Contactez-moi
            </a>
          </div>

          <div className="md:hidden">
            <button
              className="text-gray-600 hover:text-secondary transition p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile animé */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur shadow-xl border-t border-gray-100 overflow-hidden"
          >
            <div className="py-4 px-4 flex flex-col space-y-1">
              {isHomePage ? (
                navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.id)}
                    className={`text-left font-medium text-lg px-4 py-2.5 rounded-lg transition-colors ${
                      activeSection === link.id ? 'text-secondary bg-secondary/10' : 'text-gray-600 hover:text-secondary hover:bg-gray-50'
                    }`}
                  >
                    {link.name}
                  </button>
                ))
              ) : (
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-gray-600 hover:text-secondary font-medium text-lg px-4 py-2.5 rounded-lg hover:bg-gray-50">
                  Retour à l'accueil
                </Link>
              )}
              <a href="mailto:anasselrhattas7@gmail.com" className="mt-2 text-center px-5 py-3 rounded-full bg-secondary text-white font-semibold shadow-lg shadow-secondary/30">
                Contactez-moi
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
