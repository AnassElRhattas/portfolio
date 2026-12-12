import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Mail, ChevronDown } from 'lucide-react';

const stats = [
  { value: '10+', label: 'Projets réalisés' },
  { value: '17', label: 'Dépôts GitHub' },
  { value: 'Master 2', label: 'Ingénierie Logicielle' },
];

const Hero = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative bg-white text-dark pt-[72px]">
      <div className="relative lg:h-[calc(100vh-72px)] lg:min-h-[580px] overflow-hidden flex flex-col">
      {/* Image plein écran, entière — paysage sur desktop, verticale sur petit écran */}
      <img
        src="/assets/hero-light.jpg"
        alt="Anass El Rhattas, développeur Full Stack — Portfolio"
        className="hero-light-img hidden lg:block w-full lg:absolute lg:inset-0 lg:h-full object-cover object-center select-none"
      />
      <img
        src="/assets/hero-mobile.jpg"
        alt="Anass El Rhattas, développeur Full Stack — Portfolio"
        className="hero-light-img lg:hidden w-full h-auto select-none"
      />

      <img
        src="/assets/hero-dark.jpg"
        alt="Anass El Rhattas, développeur Full Stack — Portfolio, thème sombre néon rouge"
        className="hero-dark-img hidden lg:block absolute inset-0 w-full h-full object-cover object-center select-none"
      />

      <img
        src="/assets/hero-dark-mobile.jpg"
        alt="Anass El Rhattas, développeur Full Stack — Portfolio, thème sombre néon rouge"
        className="hero-dark-mobile-img lg:hidden absolute top-0 left-0 w-full h-auto select-none"
      />

      <div className="hidden lg:block flex-1"></div>

      {/* Barre d'actions en verre dépoli, fusionnée au bas de l'image */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.45 }}
        className="relative z-10 px-3 sm:px-6 pb-5 lg:pb-7"
      >
        <div className="max-w-6xl mx-auto bg-white rounded-[1.75rem] xl:rounded-full shadow-2xl shadow-emerald-900/15 ring-1 ring-gray-100">
          <div className="px-4 sm:px-5 py-3 flex flex-col xl:flex-row items-center gap-4 xl:gap-6">
            {/* Badge + boutons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/40 text-secondary text-sm font-semibold whitespace-nowrap">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                </span>
                Stage PFE — Jan. 2027
              </span>
              <div className="flex gap-3">
                <button
                  onClick={() => scrollTo('projects')}
                  className="inline-flex items-center justify-center px-6 py-3 font-bold rounded-full bg-secondary text-white hover:bg-emerald-600 shadow-lg shadow-secondary/40 transition transform hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Voir mes projets <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <Link
                  to="/cv"
                  className="inline-flex items-center justify-center px-6 py-3 font-bold rounded-full bg-white/90 text-gray-700 border border-gray-200 hover:border-secondary hover:text-secondary shadow-sm transition transform hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <FileText className="mr-2 w-5 h-5" /> Mon CV
                </Link>
              </div>
            </div>

            {/* Chiffres clés */}
            <div className="flex items-center divide-x divide-gray-200 mx-auto">
              {stats.map((stat, i) => (
                <div key={stat.label} className={`text-center ${i === 0 ? 'pr-5' : 'px-5'}`}>
                  <div className="text-[22px] font-extrabold text-dark leading-none whitespace-nowrap">
                    {stat.value}
                    {!stat.value.endsWith('+') && <span className="text-secondary">.</span>}
                  </div>
                  <div className="text-xs text-gray-500 font-medium mt-1.5 whitespace-nowrap">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Réseaux + défilement */}
            <div className="flex items-center gap-3 shrink-0">
              <a href="https://github.com/AnassElRhattas" target="_blank" rel="noreferrer" aria-label="GitHub" className="w-11 h-11 rounded-full bg-white/90 shadow flex items-center justify-center text-gray-700 hover:bg-dark hover:text-white hover:-translate-y-1 transition-all">
                <i className="fab fa-github text-xl" />
              </a>
              <a href="https://www.linkedin.com/in/anass-el-rhattas-419696307/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-11 h-11 rounded-full bg-white/90 shadow flex items-center justify-center text-gray-700 hover:bg-[#0077b5] hover:text-white hover:-translate-y-1 transition-all">
                <i className="fab fa-linkedin text-xl" />
              </a>
              <a href="mailto:anasselrhattas6@gmail.com" aria-label="E-mail" className="w-11 h-11 rounded-full bg-white/90 shadow flex items-center justify-center text-gray-700 hover:bg-secondary hover:text-white hover:-translate-y-1 transition-all">
                <Mail className="w-5 h-5" />
              </a>
              <button
                onClick={() => scrollTo('about')}
                aria-label="Défiler vers la section À propos"
                className="ml-1 w-11 h-11 rounded-full bg-dark text-white shadow flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
                  <ChevronDown className="w-5 h-5" />
                </motion.span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
      </div>
    </section>
  );
};

export default Hero;
