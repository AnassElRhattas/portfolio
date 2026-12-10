import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/assets/logo.png" alt="Logo AE" className="h-11 w-11 object-contain bg-white rounded-xl p-1" />
              <span className="text-xl font-bold tracking-tighter text-white">EL RHATTAS<span className="text-secondary">.</span></span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Développeur Web Full Stack — Laravel, React, Next.js, Spring Boot. À la recherche d'un stage PFE dès janvier 2027.
            </p>
          </div>

          <nav aria-label="Liens du pied de page">
            <h4 className="text-white font-bold mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'À Propos', id: 'about' },
                { name: 'Compétences', id: 'skills' },
                { name: 'Parcours', id: 'resume' },
                { name: 'Projets', id: 'projects' },
                { name: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button onClick={() => scrollTo(link.id)} className="hover:text-secondary transition-colors">
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="text-white font-bold mb-4">Me suivre</h4>
            <div className="flex gap-3">
              <a href="https://github.com/AnassElRhattas" target="_blank" rel="noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-white hover:-translate-y-1 transition-all">
                <i className="fab fa-github text-lg" />
              </a>
              <a href="https://www.linkedin.com/in/anass-el-rhattas-419696307/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0077b5] hover:text-white hover:-translate-y-1 transition-all">
                <i className="fab fa-linkedin text-lg" />
              </a>
              <a href="mailto:anasselrhattas7@gmail.com" aria-label="E-mail" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-white hover:-translate-y-1 transition-all">
                <i className="fas fa-envelope" />
              </a>
            </div>
            <p className="text-sm text-gray-400 mt-5">Agadir, Maroc — mobilité Casablanca</p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 flex items-center">
            &copy; {year} Anass El Rhattas. Conçu avec <Heart className="w-4 h-4 text-secondary mx-1 fill-current" /> et React &amp; Tailwind CSS.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-sm font-medium hover:text-secondary transition-colors"
          >
            Retour en haut <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
