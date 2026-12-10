import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Tractor, Bot, MessageCircle, Users, ShoppingCart, Briefcase, Search, CalendarDays, BookOpen, FolderGit2, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import Section from './Section';

// Map icon names to Lucide components
const IconMap = {
  'tractor': Tractor,
  'bot': Bot,
  'message-circle': MessageCircle,
  'users': Users,
  'shopping-cart': ShoppingCart,
  'briefcase': Briefcase,
  'search': Search,
  'calendar': CalendarDays,
  'book-open': BookOpen
};

const filters = [
  { name: 'Tous', match: () => true },
  { name: 'Laravel', match: (p) => p.tags.includes('Laravel') },
  { name: 'React', match: (p) => p.tags.includes('React') },
  { name: 'IA & Python', match: (p) => p.tags.some((t) => ['IA', 'Python', 'FastAPI', 'Django'].includes(t)) },
  { name: 'Cloud & DevOps', match: (p) => p.tags.some((t) => ['Docker', 'Azure', 'CI/CD', 'Firebase', 'GitHub Actions'].includes(t)) },
];

const ProjectsList = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const visibleProjects = projects.filter(filters.find((f) => f.name === activeFilter).match);

  return (
    <Section id="projects" className="bg-gray-50" title="Mes Réalisations" subtitle="Portfolio">
      {/* Filtres par technologie */}
      <div className="flex flex-wrap justify-center gap-3 mb-12" role="group" aria-label="Filtrer les projets par technologie">
        {filters.map((filter) => {
          const count = projects.filter(filter.match).length;
          const isActive = activeFilter === filter.name;
          return (
            <button
              key={filter.name}
              onClick={() => setActiveFilter(filter.name)}
              aria-pressed={isActive}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                isActive
                  ? 'bg-secondary text-white shadow-lg shadow-secondary/30 scale-105'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-secondary hover:text-secondary'
              }`}
            >
              {filter.name}
              <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${isActive ? 'bg-white/25' : 'bg-gray-100'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => {
            const Icon = IconMap[project.icon] || Briefcase;
            const hasImage = project.heroImage && !project.heroImage.includes('logo.png') && !project.heroImage.includes('_hero.jpg');

            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className="project-card bg-white rounded-2xl overflow-hidden border border-gray-100 flex flex-col group relative"
              >
                <Link to={`/projects/${project.id}`} className="block" aria-label={`Voir le projet ${project.title}`}>
                  <div className="bg-gray-50 relative overflow-hidden">
                    {hasImage ? (
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-48 object-cover object-top transition-transform duration-500 transform group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-48 flex items-center justify-center relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-gray-50 group-hover:from-secondary/20 group-hover:to-secondary/5 transition-colors"></div>
                        <Icon className="w-16 h-16 text-gray-400 group-hover:text-secondary relative z-10 transition-all duration-300 transform group-hover:scale-110" />
                      </div>
                    )}
                    {project.liveUrl && (
                      <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-white text-xs font-bold shadow-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                        En ligne
                      </span>
                    )}
                  </div>
                </Link>
                <div className="p-6 flex-grow flex flex-col">
                  <Link to={`/projects/${project.id}`}>
                    <h4 className="text-xl font-bold mb-2 group-hover:text-secondary transition-colors flex items-center justify-between">
                      {project.title}
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    </h4>
                  </Link>
                  <p className="text-gray-600 text-sm mb-4 flex-grow">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => {
                          const f = filters.find((fl) => fl.name === tag);
                          if (f) setActiveFilter(f.name);
                        }}
                        className="px-3 py-1 bg-gray-100 hover:bg-secondary/10 hover:text-secondary text-xs font-medium rounded-full transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                  {(project.githubUrl || project.liveUrl) && (
                    <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-dark transition-colors"
                        >
                          <FolderGit2 className="w-4 h-4" /> Code source
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary hover:underline transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" /> Démo en ligne
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};

export default ProjectsList;
