import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (!isHomePage) return;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Accueil', id: 'hero' },
    { name: 'À Propos', id: 'about' },
    { name: 'Compétences', id: 'skills' },
    { name: 'Parcours', id: 'resume' },
    { name: 'Projets', id: 'projects' },
    { name: 'Partenaires', id: 'clients' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'nav-glass py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/assets/logo.png" alt="Logo AE" className="h-14 w-14 object-contain mix-blend-multiply scale-110 transition-transform group-hover:scale-125" />
            <span className="text-2xl font-bold tracking-tighter text-dark ml-1">EL RHATTAS<span className="text-secondary">.</span></span>
          </Link>
          
          <div className="hidden md:flex space-x-8 items-center">
            {isHomePage ? (
              navLinks.map((link) => (
                <button 
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className="text-gray-600 hover:text-secondary font-medium transition"
                >
                  {link.name}
                </button>
              ))
            ) : (
              <Link to="/" className="text-gray-600 hover:text-secondary font-medium transition">
                Retour à l'accueil
              </Link>
            )}
            <a href="mailto:anasselrhattas7@gmail.com" className="px-5 py-2.5 rounded-full bg-secondary text-white font-semibold hover:bg-opacity-90 shadow-lg shadow-secondary/30 transition transform hover:-translate-y-0.5">
              Contactez-moi
            </a>
          </div>

          <div className="md:hidden">
            <button 
              className="text-gray-600 hover:text-secondary transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 flex flex-col space-y-4">
          {isHomePage ? (
            navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-left text-gray-600 hover:text-secondary font-medium text-lg px-4 py-2 rounded-lg hover:bg-gray-50"
              >
                {link.name}
              </button>
            ))
          ) : (
            <Link to="/" className="text-gray-600 hover:text-secondary font-medium text-lg px-4 py-2 rounded-lg hover:bg-gray-50">
              Retour à l'accueil
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
