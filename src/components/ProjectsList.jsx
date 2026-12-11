import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { projects } from '../data/projects';

const filters = [
  { name: 'Tous', match: () => true },
  { name: 'Laravel', match: (p) => p.tags.includes('Laravel') },
  { name: 'React', match: (p) => p.tags.includes('React') },
  { name: 'IA & Python', match: (p) => p.tags.some((t) => ['IA', 'Python', 'FastAPI', 'Django'].includes(t)) },
  { name: 'Cloud & DevOps', match: (p) => p.tags.some((t) => ['Docker', 'Azure', 'CI/CD', 'Firebase', 'GitHub Actions'].includes(t)) },
];

const FEATURED_IDS = ['agrizeri', 'lostfinder', 'evently'];
const INDEX_PAGE_SIZE = 10;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const hasRealImage = (p) =>
  p.heroImage && !p.heroImage.includes('logo.png') && !p.heroImage.includes('_hero.jpg');

const numberOf = (p) => String(projects.indexOf(p) + 1).padStart(2, '0');

const ProjectLinks = ({ project }) => (
  <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
    <Link
      to={`/projects/${project.id}`}
      className="inline-flex items-center gap-2 font-mono text-sm tracking-wide text-dark underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors"
    >
      Voir le projet
      <ArrowRight className="w-4 h-4" />
    </Link>
    {project.githubUrl ? (
      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-sm tracking-wide text-gray-500 hover:text-dark transition-colors">
        Code source <ArrowUpRight className="w-4 h-4" />
      </a>
    ) : (
      <span className="font-mono text-sm tracking-wide text-gray-400">Projet client — code privé</span>
    )}
    {project.liveUrl && (
      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-sm font-bold tracking-wide text-secondary hover:underline underline-offset-4 transition-colors">
        Démo en ligne <ArrowUpRight className="w-4 h-4" />
      </a>
    )}
  </div>
);

const ProjectsList = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [showAll, setShowAll] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const indexRef = useRef(null);

  const filtered = projects.filter(filters.find((f) => f.name === activeFilter).match);
  const featured = activeFilter === 'Tous'
    ? FEATURED_IDS.map((id) => projects.find((p) => p.id === id)).filter(Boolean)
    : [];
  const indexProjects = activeFilter === 'Tous'
    ? filtered.filter((p) => !FEATURED_IDS.includes(p.id))
    : filtered;
  const visibleIndex = showAll ? indexProjects : indexProjects.slice(0, INDEX_PAGE_SIZE);

  const onIndexMouseMove = (e) => {
    const rect = indexRef.current?.getBoundingClientRect();
    if (rect) setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section id="projects" className="bg-white text-dark scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <motion.div {...fadeUp} className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
          <span>03 — Mes projets</span>
          <span className="hidden sm:inline">{projects.length} réalisations</span>
          <span>Édition 2026</span>
        </motion.div>

        <motion.h2 {...fadeUp} className="mt-10 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight max-w-4xl">
          Des produits construits,{' '}
          <span className="font-serif italic font-medium text-secondary">pas des exercices.</span>
        </motion.h2>

        <motion.p {...fadeUp} className="mt-6 text-lg sm:text-xl leading-relaxed text-gray-600 max-w-2xl">
          Trois projets à la une, puis l’index complet. Survolez une ligne de
          l’index pour voir le projet, cliquez pour le détail.
        </motion.p>

        {/* Filtres en index typographique */}
        <motion.div {...fadeUp} className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-y border-gray-300 py-5" role="group" aria-label="Filtrer les projets par technologie">
          {filters.map((filter) => {
            const count = projects.filter(filter.match).length;
            const isActive = activeFilter === filter.name;
            return (
              <button
                key={filter.name}
                onClick={() => { setActiveFilter(filter.name); setShowAll(false); }}
                aria-pressed={isActive}
                className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                  isActive
                    ? 'text-dark underline decoration-secondary decoration-[3px] underline-offset-8'
                    : 'text-gray-400 hover:text-dark'
                }`}
              >
                {filter.name}
                <sup className={`ml-1.5 font-mono text-[11px] tracking-normal ${isActive ? 'text-secondary' : 'text-gray-400'}`}>
                  {count}
                </sup>
              </button>
            );
          })}
        </motion.div>

        {/* À la une : les 3 projets forts en grand format */}
        {featured.length > 0 && (
          <>
            <motion.p {...fadeUp} className="mt-14 font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
              À la une — Sélection de l’éditeur
            </motion.p>
            <div>
              {featured.map((project, index) => {
                const reversed = index % 2 === 1;
                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-gray-300 py-12 lg:py-16"
                  >
                    <Link to={`/projects/${project.id}`} aria-label={`Voir le projet ${project.title}`} className={`lg:col-span-6 block ${reversed ? 'lg:order-2' : ''}`}>
                      <div className="relative">
                        <div className="absolute inset-0 translate-x-3 translate-y-3 border border-secondary/40 pointer-events-none" aria-hidden="true"></div>
                        <div className="relative overflow-hidden bg-emerald-50">
                          {hasRealImage(project) ? (
                            <img src={project.heroImage} alt={project.title} loading="lazy" className="w-full aspect-[16/10] object-cover object-top grayscale-[35%] group-hover:grayscale-0 group-hover:scale-[1.04] transition duration-700" />
                          ) : (
                            <div className="w-full aspect-[16/10] flex items-center justify-center bg-dark relative overflow-hidden">
                              <span className="font-serif italic text-[9rem] leading-none text-white/10 select-none" aria-hidden="true">{numberOf(project)}</span>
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
                    <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                      <p className="font-mono text-sm tracking-[0.2em] text-gray-400 group-hover:text-secondary transition-colors">/{numberOf(project)}</p>
                      <Link to={`/projects/${project.id}`} className="block mt-3">
                        <h3 className="text-4xl sm:text-5xl font-extrabold leading-[1.05] tracking-tight group-hover:translate-x-2 transition-transform duration-300">{project.title}</h3>
                      </Link>
                      <p className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500">{project.tags.join(' · ')}</p>
                      <p className="mt-5 text-lg leading-relaxed text-gray-600 max-w-xl">{project.shortDescription}</p>
                      <div className="mt-7"><ProjectLinks project={project} /></div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </>
        )}

        {/* Index complet : lignes compactes, aperçu flottant au survol */}
        <motion.p {...fadeUp} className="mt-14 font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500 flex items-baseline justify-between">
          <span>{activeFilter === 'Tous' ? 'L’index complet' : `Résultats — ${activeFilter}`}</span>
          <span>{indexProjects.length} projet{indexProjects.length > 1 ? 's' : ''}</span>
        </motion.p>

        <div
          ref={indexRef}
          onMouseMove={onIndexMouseMove}
          onMouseLeave={() => setHovered(null)}
          className="relative mt-4 border-t border-gray-300"
        >
          {/* Aperçu flottant qui suit le curseur (desktop) */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                key={hovered.id}
                initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.92, rotate: 2 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="pointer-events-none absolute z-20 hidden lg:block w-72 shadow-2xl shadow-emerald-900/25"
                style={{ left: mouse.x + 28, top: mouse.y - 90 }}
                aria-hidden="true"
              >
                {hasRealImage(hovered) ? (
                  <img src={hovered.heroImage} alt="" className="w-full aspect-[16/10] object-cover object-top" />
                ) : (
                  <div className="w-full aspect-[16/10] bg-dark flex items-center justify-center relative overflow-hidden">
                    <span className="font-serif italic text-7xl text-white/15 select-none">{numberOf(hovered)}</span>
                    <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.25em] uppercase text-emerald-300">{hovered.tags.slice(0, 3).join(' · ')}</span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="popLayout">
            {visibleIndex.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                onMouseEnter={() => setHovered(project)}
                className="group border-b border-gray-300"
              >
                <div className="grid grid-cols-12 items-center gap-3 sm:gap-6 py-6 px-2 -mx-2 hover:bg-emerald-50/60 transition-colors">
                  <span className="col-span-2 sm:col-span-1 font-mono text-sm tracking-[0.2em] text-gray-400 group-hover:text-secondary transition-colors">
                    /{numberOf(project)}
                  </span>
                  {/* Vignette mobile */}
                  <span className="col-span-3 sm:hidden">
                    {hasRealImage(project) ? (
                      <img src={project.heroImage} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover object-top" />
                    ) : (
                      <span className="w-full aspect-[4/3] bg-dark flex items-center justify-center font-serif italic text-2xl text-white/30">{numberOf(project)}</span>
                    )}
                  </span>
                  <div className="col-span-7 sm:col-span-6">
                    <Link to={`/projects/${project.id}`}>
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="mt-1.5 font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500">{project.tags.join(' · ')}</p>
                  </div>
                  <div className="hidden md:block md:col-span-3">
                    <p className="text-sm leading-relaxed text-gray-500 line-clamp-2">{project.shortDescription}</p>
                  </div>
                  <div className="col-span-12 sm:col-span-5 md:col-span-2 flex sm:justify-end gap-5 pl-[16.6%] sm:pl-0">
                    <Link to={`/projects/${project.id}`} aria-label={`Voir le projet ${project.title}`} className="inline-flex items-center gap-1.5 font-mono text-sm tracking-wide text-dark underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors">
                      Détail <ArrowRight className="w-4 h-4" />
                    </Link>
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-sm tracking-wide text-gray-500 hover:text-dark transition-colors">
                        Code <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-sm font-bold tracking-wide text-secondary hover:underline underline-offset-4">
                        Démo <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>

          {indexProjects.length > INDEX_PAGE_SIZE && !showAll && (
            <button
              onClick={() => setShowAll(true)}
              className="mt-8 inline-flex items-center gap-2 font-mono text-sm tracking-wide text-dark underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors"
            >
              <Plus className="w-4 h-4" />
              Voir tout l’index ({indexProjects.length - INDEX_PAGE_SIZE} de plus)
            </button>
          )}
        </div>

        <motion.p {...fadeUp} className="mt-10 font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500 flex items-baseline justify-between">
          <span>Fin de l’index — {projects.length} projets</span>
          <a href="https://github.com/AnassElRhattas" target="_blank" rel="noreferrer" className="text-dark underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors normal-case tracking-normal text-sm font-bold">
            Tout voir sur GitHub
          </a>
        </motion.p>
      </div>
    </section>
  );
};

export default ProjectsList;
