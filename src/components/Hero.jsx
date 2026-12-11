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
      <div className="relative h-[calc(100vh-72px)] min-h-[600px] max-h-[920px] overflow-hidden flex flex-col justify-end">
        {/* Image plein écran */}
        <motion.img
          src="/assets/hero-light.jpg"
          alt="Anass El Rhattas, développeur Full Stack — Portfolio"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full object-cover object-[58%_top] md:object-center select-none"
        />

        {/* Dégradé doux en bas pour assurer la lisibilité et la transition vers la section suivante */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white via-white/75 to-transparent"
        />

        {/* Dock d'actions flottant en verre dépoli */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5 sm:pb-7"
        >
          <div className="bg-white/90 backdrop-blur-xl border border-gray-200/80 shadow-[0_16px_40px_-12px_rgba(15,23,42,0.16)] rounded-2xl lg:rounded-full px-4 py-3.5 sm:px-6 sm:py-3.5 flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Zone gauche : Disponibilité + Actions principales */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 shrink-0">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-semibold whitespace-nowrap">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                Stage PFE — Jan. 2027
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => scrollTo('projects')}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm sm:text-base font-bold rounded-full bg-secondary text-white hover:bg-emerald-600 shadow-md shadow-secondary/30 transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Voir mes projets <ArrowRight className="ml-1.5 w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <Link
                  to="/cv"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm sm:text-base font-semibold rounded-full bg-gray-50 text-dark border border-gray-200 hover:border-secondary hover:text-secondary hover:bg-emerald-50/50 transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <FileText className="mr-1.5 w-4 h-4 sm:w-5 sm:h-5" /> Mon CV
                </Link>
              </div>
            </div>

            {/* Zone centrale : Chiffres clés lisibles */}
            <div className="hidden md:flex items-center divide-x divide-gray-200">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`text-center ${i === 0 ? 'pr-5 xl:pr-6' : i === stats.length - 1 ? 'pl-5 xl:pl-6' : 'px-5 xl:px-6'}`}
                >
                  <div className="text-lg xl:text-xl font-extrabold text-dark leading-tight whitespace-nowrap">
                    {stat.value}
                  </div>
                  <div className="text-[11px] xl:text-xs text-gray-500 font-medium mt-0.5 whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Zone droite : Réseaux + Défilement */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="https://github.com/AnassElRhattas"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200/80 flex items-center justify-center text-gray-700 hover:bg-dark hover:text-white hover:border-dark hover:-translate-y-0.5 transition-all"
              >
                <i className="fab fa-github text-lg" />
              </a>
              <a
                href="https://www.linkedin.com/in/anass-el-rhattas-419696307/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200/80 flex items-center justify-center text-gray-700 hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] hover:-translate-y-0.5 transition-all"
              >
                <i className="fab fa-linkedin text-lg" />
              </a>
              <a
                href="mailto:anasselrhattas7@gmail.com"
                aria-label="E-mail"
                className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200/80 flex items-center justify-center text-gray-700 hover:bg-secondary hover:text-white hover:border-secondary hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>

              <div className="w-px h-6 bg-gray-200 mx-1" aria-hidden="true" />

              <button
                onClick={() => scrollTo('about')}
                aria-label="Défiler vers la section À propos"
                className="w-10 h-10 rounded-full bg-dark text-white shadow-sm flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <motion.span animate={{ y: [0, 3, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
