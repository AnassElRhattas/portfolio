import { Link } from 'react-router-dom';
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

const ProjectsList = () => {
  return (
    <Section id="projects" className="bg-gray-50" title="Mes Réalisations" subtitle="Portfolio">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => {
          const Icon = IconMap[project.icon] || Briefcase;

          return (
            <article
              key={project.id}
              className="project-card bg-white rounded-2xl overflow-hidden border border-gray-100 flex flex-col group transition-colors relative"
            >
              <Link to={`/projects/${project.id}`} className="block">
                <div className="bg-gray-50 flex items-center justify-center relative overflow-hidden">
                  {project.heroImage && !project.heroImage.includes('logo.png') && !project.heroImage.includes('_hero.jpg') ? (
                    <img src={project.heroImage} alt={project.title} className="w-full h-auto object-contain transition-transform duration-300 transform group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-48 flex items-center justify-center relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-50 opacity-80 group-hover:from-secondary/20 group-hover:to-secondary/5 transition-colors"></div>
                      <Icon className="w-16 h-16 text-gray-400 group-hover:text-secondary relative z-10 transition-transform duration-300 transform group-hover:scale-110" />
                    </div>
                  )}
                </div>
              </Link>
              <div className="p-6 flex-grow flex flex-col">
                <Link to={`/projects/${project.id}`}>
                  <h4 className="text-xl font-bold mb-2 group-hover:text-secondary transition-colors flex items-center justify-between">
                    {project.title}
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </h4>
                </Link>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  {project.shortDescription}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 text-xs font-medium rounded-full">
                      {tag}
                    </span>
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
            </article>
          );
        })}
      </div>
    </Section>
  );
};

export default ProjectsList;
