import { useCallback, useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { projects } from '../data/projects';
import Footer from '../components/Footer';

const normalizeGallery = (project) =>
  (project.gallery || []).map((item) =>
    typeof item === 'object' && item !== null
      ? { url: item.url, description: item.description || '' }
      : { url: item, description: '' }
  );

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const gallery = project ? normalizeGallery(project) : [];
  const go = useCallback(
    (dir) => setCurrent((c) => (gallery.length ? (c + dir + gallery.length) % gallery.length : 0)),
    [gallery.length]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    setCurrent(0);
    setLightbox(false);
  }, [id]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, go]);

  if (!project) return <Navigate to="/" replace />;

  const index = projects.indexOf(project);
  const number = String(index + 1).padStart(2, '0');
  const nextProject = projects[(index + 1) % projects.length];
  const activeShot = gallery[current];

  return (
    <div className="bg-white text-dark antialiased min-h-screen flex flex-col">
      {/* Barre supérieure, même langue que le menu principal */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
          <Link to="/" className="group inline-flex items-center gap-2 font-mono text-sm tracking-wide hover:text-secondary transition-colors">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Retour à l’index
          </Link>
          <span className="text-xl font-bold tracking-tighter">EL RHATTAS<span className="text-secondary">.</span></span>
        </div>
      </nav>

      <main className="flex-grow pt-[72px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          {/* En-tête éditorial */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <div className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
              <span>Projet /{number} — {project.headerLabel || 'Réalisation'}</span>
              <span className="hidden sm:inline">{project.tags.join(' · ')}</span>
              <span>Édition 2026</span>
            </div>

            <h1 className="mt-10 text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-[1.0] tracking-tight max-w-5xl">
              {project.title}
            </h1>
            <p className="mt-7 text-xl sm:text-2xl leading-relaxed text-gray-600 max-w-3xl">
              {project.shortDescription}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-mono text-sm tracking-wide underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors">
                  Code source <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <span className="font-mono text-sm tracking-wide text-gray-400">Projet client — code privé</span>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-mono text-sm font-bold tracking-wide text-secondary hover:underline underline-offset-4">
                  Démo en ligne <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {gallery.length > 0 && (
                <span className="font-mono text-sm tracking-wide text-gray-500">
                  {gallery.length} capture{gallery.length > 1 ? 's' : ''} ci-dessous
                </span>
              )}
            </div>
          </motion.div>

          {/* Galerie : un seul écran à la fois, vignettes en dessous.
              La page ne s'allonge plus, quel que soit le nombre de captures. */}
          {gallery.length > 0 && (
            <motion.figure
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
              className="mt-14"
            >
              <div className="relative">
                <div className="absolute inset-0 translate-x-3 translate-y-3 border border-secondary/40 pointer-events-none" aria-hidden="true"></div>
                <div className="relative overflow-hidden bg-gray-50 group">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeShot.url}
                      src={activeShot.url}
                      alt={`${project.title} — capture ${current + 1}`}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="w-full aspect-[16/10] object-cover object-top cursor-zoom-in"
                      onClick={() => setLightbox(true)}
                    />
                  </AnimatePresence>

                  {gallery.length > 1 && (
                    <>
                      <button onClick={() => go(-1)} aria-label="Capture précédente" className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white text-dark shadow-lg flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button onClick={() => go(1)} aria-label="Capture suivante" className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white text-dark shadow-lg flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                  <button onClick={() => setLightbox(true)} aria-label="Agrandir la capture" className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-dark/85 text-white px-3 py-2 font-mono text-[11px] tracking-[0.15em] uppercase hover:bg-secondary transition-colors">
                    <Expand className="w-3.5 h-3.5" /> Agrandir
                  </button>
                </div>
              </div>

              <figcaption className="mt-4 flex items-baseline justify-between gap-6 border-b border-gray-300 pb-4">
                <span className="text-base text-gray-600 leading-relaxed">
                  {activeShot.description || `Capture ${current + 1} — ${project.title}`}
                </span>
                <span className="font-mono text-sm tracking-[0.2em] text-gray-500 shrink-0">
                  {String(current + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                </span>
              </figcaption>

              {/* Vignettes défilantes */}
              {gallery.length > 1 && (
                <div className="mt-5 flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {gallery.map((shot, i) => (
                    <button
                      key={shot.url + i}
                      onClick={() => setCurrent(i)}
                      aria-label={`Voir la capture ${i + 1}`}
                      aria-current={i === current}
                      className={`relative shrink-0 w-28 sm:w-36 transition-all duration-300 ${
                        i === current ? 'ring-2 ring-secondary ring-offset-2' : 'opacity-50 hover:opacity-100'
                      }`}
                    >
                      <img src={shot.url} alt="" loading="lazy" className="w-full aspect-[16/10] object-cover object-top" />
                      <span className="absolute bottom-1 left-1.5 font-mono text-[10px] font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </motion.figure>
          )}

          {/* Corps : texte + fiche technique */}
          <div className="mt-16 lg:mt-24 grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-8">
              <h2 className="border-t-2 border-dark pt-4 font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
                À propos du projet
              </h2>
              <p className="mt-8 text-lg sm:text-xl leading-relaxed text-gray-700 whitespace-pre-line">
                {project.description}
              </p>

              {project.clientValue && (
                <blockquote className="mt-12 border-l-4 border-secondary pl-6 sm:pl-8">
                  <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-dark">
                    {project.clientValue}
                  </p>
                  <cite className="not-italic mt-4 block font-mono text-[11px] tracking-[0.25em] uppercase text-gray-500">
                    Impact & valeur client
                  </cite>
                </blockquote>
              )}

              {project.features?.length > 0 && (
                <>
                  <h2 className="mt-16 border-t-2 border-dark pt-4 font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
                    Fonctionnalités clés
                  </h2>
                  <div className="mt-4 border-t border-gray-300">
                    {project.features.map((feature, i) => (
                      <article key={i} className="group grid sm:grid-cols-12 gap-2 sm:gap-6 border-b border-gray-300 py-6 px-2 -mx-2 hover:bg-emerald-50/60 transition-colors">
                        <span className="sm:col-span-1 font-mono text-sm tracking-[0.2em] text-gray-400 group-hover:text-secondary transition-colors pt-1">
                          /{String(i + 1).padStart(2, '0')}
                        </span>
                        <h3 className="sm:col-span-4 text-xl font-extrabold tracking-tight leading-snug">{feature.title}</h3>
                        <p className="sm:col-span-7 text-base sm:text-lg leading-relaxed text-gray-600">{feature.desc}</p>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Fiche technique */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="border-t-2 border-dark pt-4 font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
                  Fiche technique
                </h2>
                <dl className="mt-4">
                  {[
                    ['Frontend', project.techStack?.frontend],
                    ['Backend', project.techStack?.backend],
                    ['Intégration', project.techStack?.integration],
                  ]
                    .filter(([, list]) => list?.length > 0)
                    .map(([label, list]) => (
                      <div key={label} className="border-b border-gray-200 py-4 first:border-t">
                        <dt className="font-mono text-[11px] tracking-[0.25em] uppercase text-gray-500">{label}</dt>
                        <dd className="mt-2 text-base font-medium text-gray-800">{list.join(' · ')}</dd>
                      </div>
                    ))}
                  <div className="border-b border-gray-200 py-4">
                    <dt className="font-mono text-[11px] tracking-[0.25em] uppercase text-gray-500">Code source</dt>
                    <dd className="mt-2">
                      {project.githubUrl ? (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-mono text-sm tracking-wide underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors break-all">
                          {project.githubUrl.replace('https://github.com/', '')} <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </a>
                      ) : (
                        <span className="text-base text-gray-500">Projet client — privé</span>
                      )}
                    </dd>
                  </div>
                  {project.liveUrl && (
                    <div className="border-b border-gray-200 py-4">
                      <dt className="font-mono text-[11px] tracking-[0.25em] uppercase text-gray-500">En production</dt>
                      <dd className="mt-2">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-sm font-bold tracking-wide text-secondary hover:underline underline-offset-4">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                          </span>
                          Voir la démo <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </aside>
          </div>

          {/* Projet suivant */}
          <Link to={`/projects/${nextProject.id}`} className="group block mt-20 lg:mt-28 border-t-2 border-dark pt-8 pb-4">
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
              Projet suivant — /{String(projects.indexOf(nextProject) + 1).padStart(2, '0')}
            </span>
            <span className="mt-4 flex items-center justify-between gap-6">
              <span className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-none group-hover:translate-x-3 group-hover:text-secondary transition-all duration-300">
                {nextProject.title}
              </span>
              <ArrowRight className="w-10 h-10 sm:w-14 sm:h-14 shrink-0 text-secondary group-hover:translate-x-2 transition-transform" />
            </span>
          </Link>
        </div>
      </main>

      <Footer />

      {/* Visionneuse plein écran */}
      <AnimatePresence>
        {lightbox && activeShot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark/95 flex flex-col"
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`Capture ${current + 1} de ${project.title} en plein écran`}
          >
            <div className="flex items-center justify-between px-4 sm:px-8 h-[72px] text-white">
              <span className="font-mono text-sm tracking-[0.2em]">
                {String(current + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')} — {project.title}
              </span>
              <button aria-label="Fermer" className="w-11 h-11 flex items-center justify-center hover:bg-secondary transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="relative flex-1 flex items-center justify-center px-4 sm:px-20 pb-10" onClick={(e) => e.stopPropagation()}>
              <motion.img
                key={activeShot.url}
                src={activeShot.url}
                alt={`${project.title} — capture ${current + 1}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="max-h-full max-w-full object-contain shadow-2xl"
              />
              {gallery.length > 1 && (
                <>
                  <button onClick={() => go(-1)} aria-label="Capture précédente" className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white text-dark flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={() => go(1)} aria-label="Capture suivante" className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white text-dark flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            {activeShot.description && (
              <p className="px-4 sm:px-8 pb-8 text-center text-gray-300 max-w-3xl mx-auto leading-relaxed">
                {activeShot.description}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
