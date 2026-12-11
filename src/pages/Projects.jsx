import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { projects } from '../data/projects';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const filters = [
  { name: 'Tous', match: () => true },
  { name: 'Laravel', match: (p) => p.tags.includes('Laravel') },
  { name: 'React', match: (p) => p.tags.includes('React') },
  { name: 'IA & Python', match: (p) => p.tags.some((t) => ['IA', 'Python', 'FastAPI', 'Django'].includes(t)) },
  { name: 'Cloud & DevOps', match: (p) => p.tags.some((t) => ['Docker', 'Azure', 'CI/CD', 'Firebase', 'GitHub Actions'].includes(t)) },
];

const hasRealImage = (p) =>
  p.heroImage && !p.heroImage.includes('logo.png') && !p.heroImage.includes('_hero.jpg');

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [query, setQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const visible = useMemo(() => {
    const byFilter = projects.filter(filters.find((f) => f.name === activeFilter).match);
    const q = query.trim().toLowerCase();
    if (!q) return byFilter;
    return byFilter.filter((p) =>
      [p.title, p.shortDescription, ...p.tags].join(' ').toLowerCase().includes(q)
    );
  }, [activeFilter, query]);

  return (
    <div className="bg-white text-dark antialiased min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[72px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <div className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
              <span>Page dédiée — Mes projets</span>
              <span className="hidden sm:inline">{projects.length} réalisations</span>
              <span>Édition 2026</span>
            </div>

            <h1 className="mt-10 text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-[1.0] tracking-tight">
              Tous mes{' '}
              <span className="font-serif italic font-medium text-secondary">projets.</span>
            </h1>
            <p className="mt-7 text-lg sm:text-xl leading-relaxed text-gray-600 max-w-3xl">
              La collection complète : applications clients, plateformes, produits
              déployés. Filtrez par technologie, cherchez par mot-clé, cliquez
              pour le détail de chaque projet.
            </p>
          </motion.div>

          {/* Filtres + recherche */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="mt-12 border-y border-gray-300 py-5 flex flex-col lg:flex-row lg:items-center gap-6"
          >
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3" role="group" aria-label="Filtrer les projets par technologie">
              {filters.map((filter) => {
                const count = projects.filter(filter.match).length;
                const isActive = activeFilter === filter.name;
                return (
                  <button
                    key={filter.name}
                    onClick={() => setActiveFilter(filter.name)}
                    aria-pressed={isActive}
                    className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                      isActive
                        ? 'text-dark underline decoration-secondary decoration-[3px] underline-offset-8'
                        : 'text-gray-400 hover:text-dark'
                    }`}
                  >
                    {filter.name}
                    <sup className={`ml-1.5 font-mono text-[11px] tracking-normal ${isActive ? 'text-secondary' : 'text-gray-400'}`}>{count}</sup>
                  </button>
                );
              })}
            </div>
            <label className="lg:ml-auto flex items-center gap-3 border-b-2 border-gray-300 focus-within:border-secondary transition-colors pb-2 lg:w-72">
              <Search className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Chercher un projet, une techno…"
                className="w-full bg-transparent outline-none text-base placeholder:text-gray-400"
                aria-label="Chercher un projet"
              />
            </label>
          </motion.div>

          <p className="mt-8 font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
            {visible.length} projet{visible.length > 1 ? 's' : ''} affiché{visible.length > 1 ? 's' : ''}
            {activeFilter !== 'Tous' ? ` — ${activeFilter}` : ''}
            {query.trim() ? ` — « ${query.trim()} »` : ''}
          </p>

          {/* Grille éditoriale complète */}
          {visible.length === 0 ? (
            <div className="mt-16 border border-gray-300 py-20 text-center px-6">
              <p className="font-serif italic text-3xl text-gray-700">Aucun projet ne correspond.</p>
              <button
                onClick={() => { setQuery(''); setActiveFilter('Tous'); }}
                className="mt-6 font-mono text-sm tracking-wide underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors"
              >
                Tout afficher
              </button>
            </div>
          ) : (
            <motion.div layout className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-16">
              <AnimatePresence mode="popLayout">
                {visible.map((project) => {
                  const number = String(projects.indexOf(project) + 1).padStart(2, '0');
                  return (
                    <motion.article
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="group"
                    >
                      <Link to={`/projects/${project.id}`} aria-label={`Voir le projet ${project.title}`} className="block">
                        <div className="relative">
                          <div className="absolute inset-0 translate-x-3 translate-y-3 border border-secondary/40 pointer-events-none" aria-hidden="true"></div>
                          <div className="relative overflow-hidden bg-emerald-50">
                            {hasRealImage(project) ? (
                              <img src={project.heroImage} alt={project.title} loading="lazy" className="w-full aspect-[16/10] object-cover object-top grayscale-[35%] group-hover:grayscale-0 group-hover:scale-[1.04] transition duration-700" />
                            ) : (
                              <div className="w-full aspect-[16/10] flex items-center justify-center bg-dark relative overflow-hidden">
                                <span className="font-serif italic text-[8rem] leading-none text-white/10 select-none" aria-hidden="true">{number}</span>
                                <span className="absolute bottom-4 left-5 font-mono text-[11px] tracking-[0.25em] uppercase text-emerald-300">{project.tags.slice(0, 3).join(' · ')}</span>
                              </div>
                            )}
                            {project.liveUrl && (
                              <span className="absolute top-4 right-4 inline-flex items-center gap-2 bg-white px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.15em] uppercase text-dark">
                                <span className="relative flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                                </span>
                                En ligne
                              </span>
                            )}
                          </div>
                        </div>
                      </Link>

                      <p className="mt-7 font-mono text-sm tracking-[0.2em] text-gray-400 group-hover:text-secondary transition-colors">/{number}</p>
                      <Link to={`/projects/${project.id}`} className="block mt-2">
                        <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                          {project.title}
                        </h2>
                      </Link>
                      <p className="mt-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500">{project.tags.join(' · ')}</p>
                      <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-600">{project.shortDescription}</p>

                      <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-gray-200 pt-5">
                        <Link to={`/projects/${project.id}`} className="inline-flex items-center gap-2 font-mono text-sm tracking-wide underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors">
                          Voir le projet <ArrowRight className="w-4 h-4" />
                        </Link>
                        {project.githubUrl ? (
                          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-sm tracking-wide text-gray-500 hover:text-dark transition-colors">
                            Code source <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : (
                          <span className="font-mono text-sm tracking-wide text-gray-400">Projet client — code privé</span>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-sm font-bold tracking-wide text-secondary hover:underline underline-offset-4">
                            Démo <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}

          <div className="mt-20 border-t-2 border-dark pt-8 flex flex-col sm:flex-row items-baseline justify-between gap-4">
            <p className="font-serif italic text-2xl text-gray-700">Un projet en tête ? Parlons-en.</p>
            <a href="mailto:anasselrhattas7@gmail.com" className="font-mono text-sm tracking-wide underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors">
              anasselrhattas7@gmail.com
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
