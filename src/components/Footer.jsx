import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-dark text-gray-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Colophon, comme la dernière page d'un livre */}
        <div className="border-t border-white/20 pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
          <span>Colophon</span>
          <span className="hidden sm:inline">El Jadida — Casablanca — France</span>
          <span>{year}</span>
        </div>

        <div className="mt-12 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="text-lg leading-relaxed text-gray-300 max-w-sm">
              Développeur Web Full Stack — Laravel, React, Next.js, Spring Boot.
              À la recherche d'un stage PFE dès janvier 2027.
            </p>
            <a
              href="mailto:anasselrhattas6@gmail.com"
              className="mt-6 inline-block font-mono text-sm tracking-wide text-white underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors"
            >
              anasselrhattas6@gmail.com
            </a>
          </div>

          <nav aria-label="Liens du pied de page" className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-gray-500 mb-5">Sommaire</p>
            <ul className="space-y-3">
              {[
                { n: '01', name: 'À propos', id: 'about' },
                { n: '02', name: 'Mes services', id: 'skills' },
                { n: '03', name: 'Mes projets', id: 'projects' },
                { n: '04', name: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button onClick={() => scrollTo(link.id)} className="group flex items-baseline gap-4 text-left">
                    <span className="font-mono text-xs text-gray-500 group-hover:text-secondary transition-colors">{link.n}</span>
                    <span className="text-xl font-bold tracking-tight text-white group-hover:translate-x-1.5 group-hover:text-secondary transition-all duration-300">{link.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-gray-500 mb-5">Ailleurs</p>
            <ul className="space-y-3 text-lg font-bold tracking-tight">
              <li>
                <a href="https://github.com/AnassElRhattas" target="_blank" rel="noreferrer" className="text-white hover:text-secondary transition-colors">GitHub</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/anass-el-rhattas-419696307/" target="_blank" rel="noreferrer" className="text-white hover:text-secondary transition-colors">LinkedIn</a>
              </li>
            </ul>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="mt-10 inline-flex items-center gap-2 font-mono text-sm tracking-wide text-gray-300 underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors"
            >
              Retour en haut <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Signature géante */}
        <div className="mt-16 select-none" aria-hidden="true">
          <p className="text-[13.5vw] lg:text-[10.5rem] font-extrabold leading-[0.85] tracking-tighter text-white whitespace-nowrap">
            EL RHATTAS<span className="text-secondary">.</span>
          </p>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-gray-500">
          <p>© {year} Anass El Rhattas — Tous droits réservés</p>
          <p>Conçu et développé à El Jadida · React & Tailwind</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
