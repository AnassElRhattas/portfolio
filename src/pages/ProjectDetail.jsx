import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import Footer from '../components/Footer';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="bg-primary text-dark antialiased min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed w-full z-50 nav-glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex items-center gap-2 group text-gray-600 hover:text-secondary transition">
              <i className="fas fa-arrow-left mr-2 transform group-hover:-translate-x-1 transition"></i>
              <span className="font-medium">Retour au portfolio</span>
            </Link>
            <div>
              <span className="text-xl font-bold tracking-tighter text-dark">EL RHATTAS<span className="text-secondary">.</span></span>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Project Header */}
        <header className="pt-32 pb-16 bg-light">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-6">
              {project.headerLabel}
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">{project.title}</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              {project.shortDescription}
            </p>
            {project.gallery && project.gallery.length > 0 && (
              <div className="mb-10 text-left">
                <img 
                  src={typeof project.gallery[0] === 'object' ? project.gallery[0].url : project.gallery[0]} 
                  alt={`${project.title} App`} 
                  className="w-full rounded-2xl shadow-2xl border border-gray-100" 
                />
                {typeof project.gallery[0] === 'object' && project.gallery[0].description && (
                  <div className="mt-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">À propos de cet écran</h3>
                    <p className="text-gray-600 leading-relaxed">{project.gallery[0].description}</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </header>

        {/* Project Details */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="md:col-span-2 space-y-12">
                <div>
                  <h2 className="text-2xl font-bold mb-4 flex items-center">
                    <i className="fas fa-info-circle text-secondary mr-3"></i> À propos du projet
                  </h2>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {project.description}
                  </p>
                </div>
                
                {project.clientValue && (
                  <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
                    <h3 className="text-lg font-bold text-emerald-800 mb-2 flex items-center">
                      <i className="fas fa-chart-line mr-2"></i> Impact & Valeur Client
                    </h3>
                    <p className="text-emerald-700">
                      {project.clientValue}
                    </p>
                  </div>
                )}
                
                <div>
                  <h2 className="text-2xl font-bold mb-4 flex items-center">
                    <i className="fas fa-star text-secondary mr-3"></i> Fonctionnalités Clés
                  </h2>
                  <ul className="space-y-3">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <i className="fas fa-check text-secondary mt-1 mr-3"></i>
                        <span className="text-gray-600">
                          <strong>{feature.title} :</strong> {feature.desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.gallery && project.gallery.length > 1 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6 flex items-center">
                      <i className="fas fa-images text-secondary mr-3"></i> Galerie & Fonctionnalités
                    </h2>
                    <div className="flex flex-col gap-10">
                      {project.gallery.slice(1).map((item, idx) => {
                        const isObject = typeof item === 'object' && item !== null;
                        const imgSrc = isObject ? item.url : item;
                        const imgDesc = isObject ? item.description : null;

                        return (
                          <div key={idx} className="flex flex-col overflow-hidden bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
                            <div className="bg-gray-50 border-b border-gray-100">
                              <img 
                                src={imgSrc} 
                                alt={`Screenshot ${idx + 2}`} 
                                className="w-full h-auto object-cover max-h-[600px] object-top" 
                              />
                            </div>
                            {imgDesc && (
                              <div className="p-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center">
                                  <i className="fas fa-search-plus text-secondary mr-2 text-sm"></i> 
                                  Analyse de l'écran
                                </h3>
                                <p className="text-gray-600 leading-relaxed">{imgDesc}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar (Tech Stack) */}
              <div className="md:col-span-1">
                <div className="bg-light p-6 rounded-2xl border border-gray-100 sticky top-28">
                  <h3 className="text-xl font-bold mb-6">Technologies</h3>
                  
                  <div className="space-y-6">
                    {project.techStack.frontend && project.techStack.frontend.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Frontend</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.frontend.map((tech, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-white border border-gray-200 text-sm font-medium rounded-lg">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {project.techStack.backend && project.techStack.backend.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Backend</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.backend.map((tech, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-white border border-gray-200 text-sm font-medium rounded-lg">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.techStack.integration && project.techStack.integration.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Intégration / Autre</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.integration.map((tech, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-white border border-gray-200 text-sm font-medium rounded-lg">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <hr className="border-gray-200" />
                    
                    {project.githubUrl ? (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-dark text-white rounded-xl hover:bg-gray-800 transition font-medium">
                        <FolderGit2 className="w-5 h-5" /> Code Source sur GitHub
                      </a>
                    ) : (
                      <p className="w-full text-center px-4 py-3 bg-gray-100 text-gray-500 rounded-xl font-medium text-sm">
                        Projet client — code source privé
                      </p>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-secondary text-white rounded-xl hover:bg-opacity-90 transition font-medium">
                        <ExternalLink className="w-5 h-5" /> Voir la démo en ligne
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer is handled by the page component since original design had it here too */}
      <Footer />
    </div>
  );
};

export default ProjectDetail;
