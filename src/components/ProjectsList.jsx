import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';

const filters = [
  { name: 'Tous', match: () => true },
  { name: 'Laravel', match: (p) => p.tags.includes('Laravel') },
  { name: 'React', match: (p) => p.tags.includes('React') },
  { name: 'IA & Python', match: (p) => p.tags.some((t) => ['IA', 'Python', 'FastAPI', 'Django'].includes(t)) },
  { name: 'Cloud & DevOps', match: (p) => p.tags.some((t) => ['Docker', 'Azure', 'CI/CD', 'Firebase', 'GitHub Actions'].includes(t)) },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const ProjectsList = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const visibleProjects = projects.filter(filters.find((f) => f.name === activeFilter).match);

  return (
    <section id="projects" className="bg-white text-dark scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        {/* En-tête éditorial, même langue que À propos et Services */}
        <motion.div {...fadeUp} className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
          <span>03 — Mes projets</span>
          <span className="hidden sm:inline">Dix réalisations</span>
          <span>Édition 2026</span>
        </motion.div>

        <motion.h2 {...fadeUp} className="mt-10 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight max-w-4xl">
          Des produits construits,{' '}
          <span className="font-serif italic font-medium text-secondary">pas des exercices.</span>
        </motion.h2>

        <motion.p {...fadeUp} className="mt-6 text-lg sm:text-xl leading-relaxed text-gray-600 max-w-2xl">
          Applications clients, plateformes complètes, un produit déployé en
          production. Chaque projet ci-dessous a été mené de la conception à la
          livraison — cliquez pour le détail.
        </motion.p>

        {/* Filtres en index typographique, sans pilules */}
        <motion.div {...fadeUp} className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-y border-gray-300 py-5" role="group" aria-label="Filtrer les projets par technologie">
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
                <sup className={`ml-1.5 font-mono text-[11px] tracking-normal ${isActive ? 'text-secondary' : 'text-gray-400'}`}>
                  {count}
                </sup>
              </button>
            );
          })}
        </motion.div>

        {/* Index des projets : grandes lignes alternées */}
        <motion.div layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const hasImage = project.heroImage && !project.heroImage.includes('logo.png') && !project.heroImage.includes('_hero.jpg');
              const reversed = index % 2 === 1;
              const number = String(projects.indexOf(project) + 1).padStart(2, '0');

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-gray-300 py-12 lg:py-16"
                >
                  {/* Image */}
                  <Link
                    to={`/projects/${project.id}`}
                    aria-label={`Voir le projet ${project.title}`}
                    className={`lg:col-span-6 block ${reversed ? 'lg:order-2' : ''}`}
                  >
                    <div className="relative overflow-hidden">
                      <div className="absolute inset-0 translate-x-3 translate-y-3 border border-secondary/40 pointer-events-none z-0" aria-hidden="true"></div>
                      <div className="relative overflow-hidden bg-emerald-50">
                        {hasImage ? (
                          <img
                            src={project.heroImage}
                            alt={project.title}
                            loading="lazy"
                            className="w-full aspect-[16/10] object-cover object-top grayscale-[35%] group-hover:grayscale-0 group-hover:scale-[1.04] transition duration-700"
                          />
                        ) : (
                          <div className="w-full aspect-[16/10] flex items-center justify-center bg-dark relative overflow-hidden">
                            <span className="font-serif italic text-[9rem] leading-none text-white/10 select-none" aria-hidden="true">
                              {number}
                            </span>
                            <span className="absolute bottom-4 left-5 font-mono text-[11px] tracking-[0.25em] uppercase text-emerald-300">
                              {project.tags.slice(0, 3).join(' · ')}
                            </span>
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

                  {/* Texte */}
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                    <p className="font-mono text-sm tracking-[0.2em] text-gray-400 group-hover:text-secondary transition-colors">
                      /{number}
                    </p>
                    <Link to={`/projects/${project.id}`} className="block mt-3">
                      <h3 className="text-4xl sm:text-5xl font-extrabold leading-[1.05] tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500">
                      {project.tags.join(' · ')}
                    </p>
                    <p className="mt-5 text-lg leading-relaxed text-gray-600 max-w-xl">
                      {project.shortDescription}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                      <Link
                        to={`/projects/${project.id}`}
                        className="inline-flex items-center gap-2 font-mono text-sm tracking-wide text-dark underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors"
                      >
                        Voir le projet
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-sm tracking-wide text-gray-500 hover:text-dark transition-colors"
                        >
                          Code source <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <span className="font-mono text-sm tracking-wide text-gray-400">
                          Projet client — code privé
                        </span>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-sm font-bold tracking-wide text-secondary hover:underline underline-offset-4 transition-colors"
                        >
                          Démo en ligne <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Pied d'index */}
        <motion.p {...fadeUp} className="mt-10 font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500 flex items-baseline justify-between">
          <span>Fin de l'index — {visibleProjects.length} projet{visibleProjects.length > 1 ? 's' : ''}</span>
          <a href="https://github.com/AnassElRhattas" target="_blank" rel="noreferrer" className="text-dark underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors normal-case tracking-normal text-sm font-bold">
            Tout voir sur GitHub
          </a>
        </motion.p>
      </div>
    </section>
  );
};

export default ProjectsList;
