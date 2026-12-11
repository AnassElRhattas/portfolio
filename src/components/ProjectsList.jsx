import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';

// Les 4 meilleurs projets, mis en avant sur l'accueil.
// La collection complète vit sur la page /projets.
const BEST_IDS = ['agrizeri', 'lostfinder', 'evently', 'jobpilot'];
const bestProjects = BEST_IDS
  .map((id) => projects.find((p) => p.id === id))
  .filter(Boolean);

const hasRealImage = (p) =>
  p.heroImage && !p.heroImage.includes('logo.png') && !p.heroImage.includes('_hero.jpg');

const ProjectsList = () => {
  const [hovered, setHovered] = useState(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section id="projects" className="bg-white text-dark scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
            <span>03 — Mes projets</span>
            <span className="hidden sm:inline">Sélection — 4 projets</span>
            <span>Édition 2026</span>
          </div>

          <h2 className="mt-10 text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
            Mes meilleurs{' '}
            <span className="font-serif italic font-medium text-secondary">projets.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 max-w-2xl">
            Quatre réalisations qui résument mon travail. Survolez une ligne
            pour l’aperçu, cliquez pour le détail — la collection complète est
            sur la page projets.
          </p>
        </motion.div>

        {/* Index des 4 meilleurs, image flottante au survol */}
        <div
          className="relative mt-14 border-t border-gray-300"
          onMouseMove={onMouseMove}
          onMouseLeave={() => setHovered(null)}
        >
          <AnimatePresence>
            {hovered && (
              <motion.div
                key={hovered.id}
                initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.92, rotate: -2 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="hidden lg:block absolute z-20 w-80 pointer-events-none"
                style={{ left: mouse.x + 28, top: mouse.y - 110 }}
                aria-hidden="true"
              >
                <div className="relative">
                  <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 border border-secondary/50"></div>
                  {hasRealImage(hovered) ? (
                    <img src={hovered.heroImage} alt="" className="relative w-full aspect-[16/10] object-cover object-top shadow-2xl" />
                  ) : (
                    <div className="relative w-full aspect-[16/10] bg-dark flex items-center justify-center shadow-2xl">
                      <span className="font-serif italic text-6xl text-white/15 select-none">
                        {String(bestProjects.indexOf(hovered) + 1).padStart(2, '0')}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {bestProjects.map((project, index) => {
            const number = String(index + 1).padStart(2, '0');
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                onMouseEnter={() => setHovered(project)}
                className="group grid grid-cols-[auto_1fr] lg:grid-cols-12 gap-x-5 lg:gap-x-8 gap-y-3 border-b border-gray-300 py-8 lg:py-10 px-2 -mx-2 hover:bg-emerald-50/60 transition-colors"
              >
                {/* Vignette mobile */}
                <Link to={`/projects/${project.id}`} className="lg:hidden block w-24 shrink-0" aria-label={`Voir le projet ${project.title}`}>
                  {hasRealImage(project) ? (
                    <img src={project.heroImage} alt={project.title} loading="lazy" className="w-24 aspect-[4/3] object-cover object-top" />
                  ) : (
                    <div className="w-24 aspect-[4/3] bg-dark flex items-center justify-center">
                      <span className="font-serif italic text-2xl text-white/20 select-none">{number}</span>
                    </div>
                  )}
                </Link>

                <div className="lg:col-span-1 font-mono text-sm tracking-[0.2em] text-gray-400 group-hover:text-secondary transition-colors lg:pt-3">
                  /{number}
                </div>

                <div className="lg:col-span-5 min-w-0">
                  <Link to={`/projects/${project.id}`} className="block">
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="mt-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500">
                    {project.tags.join(' · ')}
                  </p>
                </div>

                <div className="col-span-2 lg:col-span-4">
                  <p className="text-base sm:text-lg leading-relaxed text-gray-600">
                    {project.shortDescription}
                  </p>
                  {project.liveUrl && (
                    <span className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.15em] uppercase text-dark">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                      </span>
                      En ligne
                    </span>
                  )}
                </div>

                <div className="col-span-2 lg:col-span-2 flex lg:flex-col flex-wrap lg:items-end gap-x-6 gap-y-2.5 lg:pt-3">
                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center gap-2 font-mono text-sm tracking-wide underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors"
                  >
                    Détail <ArrowRight className="w-4 h-4" />
                  </Link>
                  {project.githubUrl ? (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-sm tracking-wide text-gray-500 hover:text-dark transition-colors">
                      Code <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="font-mono text-sm tracking-wide text-gray-400">Code privé</span>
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
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-baseline justify-between gap-4">
          <p className="font-serif italic text-2xl text-gray-700">
            Et {projects.length - bestProjects.length} autres réalisations à découvrir.
          </p>
          <Link
            to="/projets"
            className="inline-flex items-center gap-3 bg-dark text-white px-7 py-3.5 font-mono text-sm tracking-wide hover:bg-secondary transition-colors"
          >
            Voir tous les projets ({projects.length})
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsList;
