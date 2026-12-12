import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';

const navLinks = [
  { name: 'Accueil', id: 'hero' },
  { name: 'À Propos', id: 'about' },
  { name: 'Compétences', id: 'skills' },
  { name: 'Projets', id: 'projects', route: '/projets' },
  { name: 'Partenaires', id: 'clients' },
  { name: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const navigate = useNavigate();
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
    if (!isHomePage) {
      navigate(`/#${id}`);
      return;
    }
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const isLinkActive = (link) =>
    link.route ? location.pathname === link.route : isHomePage && activeSection === link.id;

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Menu flottant en pilule de verre, intégré à l'image héros */}
      <nav
        className={`relative w-full border-b backdrop-blur-sm transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 border-gray-200 shadow-md shadow-emerald-600/5'
            : 'bg-white/90 border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 h-[72px]">
          <Link to="/" className="flex items-center group" aria-label="Retour à l'accueil">
            <span className="text-xl sm:text-2xl font-bold tracking-tighter text-dark">EL RHATTAS<span className="text-secondary">.</span></span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {(
              navLinks.map((link) =>
                link.route ? (
                  <Link
                    key={link.name}
                    to={link.route}
                    className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                      isLinkActive(link)
                        ? 'bg-secondary text-white shadow-md shadow-secondary/30'
                        : 'text-gray-700 hover:text-secondary hover:bg-secondary/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.id)}
                    className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                      isLinkActive(link)
                        ? 'bg-secondary text-white shadow-md shadow-secondary/30'
                        : 'text-gray-700 hover:text-secondary hover:bg-secondary/10'
                    }`}
                  >
                    {link.name}
                  </button>
                )
              )
            )}
            <button
              onClick={() => setDark(!dark)}
              aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
              className="ml-1 w-11 h-11 rounded-full flex items-center justify-center text-gray-700 hover:text-secondary hover:bg-secondary/10 transition-all"
            >
              {dark ? <Sun size={21} /> : <Moon size={21} />}
            </button>
            <a
              href="mailto:anasselrhattas6@gmail.com"
              className="ml-2 px-5 py-2.5 rounded-full bg-dark text-white font-semibold hover:bg-secondary shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              Contactez-moi
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-1">
            <button
              onClick={() => setDark(!dark)}
              aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
              className="w-11 h-11 rounded-full flex items-center justify-center text-gray-700 hover:text-secondary hover:bg-secondary/10 transition-all"
            >
              {dark ? <Sun size={22} /> : <Moon size={22} />}
            </button>
            <button
              className="text-gray-700 hover:text-secondary transition p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Menu mobile animé, dans la même pilule de verre */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-4 pt-1 flex flex-col space-y-1">
                {(
                  navLinks.map((link) =>
                    link.route ? (
                      <Link
                        key={link.name}
                        to={link.route}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-left font-medium text-lg px-4 py-2.5 rounded-2xl transition-colors ${
                          isLinkActive(link) ? 'text-white bg-secondary' : 'text-gray-700 hover:text-secondary hover:bg-secondary/10'
                        }`}
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <button
                        key={link.name}
                        onClick={() => scrollToSection(link.id)}
                        className={`text-left font-medium text-lg px-4 py-2.5 rounded-2xl transition-colors ${
                          isLinkActive(link) ? 'text-white bg-secondary' : 'text-gray-700 hover:text-secondary hover:bg-secondary/10'
                        }`}
                      >
                        {link.name}
                      </button>
                    )
                  )
                )}
                <a href="mailto:anasselrhattas6@gmail.com" className="mt-2 text-center px-5 py-3 rounded-full bg-dark text-white font-semibold shadow-lg">
                  Contactez-moi
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
