import { motion } from 'framer-motion';
import Section from './Section';
import { Monitor, ShoppingCart, Database, Rocket, Check, ArrowRight, Search, PenTool, Code2, CloudUpload } from 'lucide-react';

const services = [
  {
    title: 'Développement Sur Mesure',
    icon: Monitor,
    description: 'Des applications web et mobiles pensées pour vos utilisateurs, rapides et agréables à utiliser au quotidien.',
    skills: ['Applications Web & Mobiles', 'Interfaces intuitives (UI/UX)', 'Performance & Rapidité', 'APIs REST sécurisées'],
    techs: ['React', 'Next.js', 'Angular', 'Tailwind CSS'],
  },
  {
    title: 'Solutions E-commerce',
    icon: ShoppingCart,
    description: 'Des boutiques en ligne qui vendent : catalogue, panier, commandes et suivi, sans friction pour le client.',
    skills: ['Boutiques en ligne optimisées', 'Commandes via WhatsApp', 'Tableaux de bord (POS)', 'Paiement & suivi de commande'],
    techs: ['Laravel', 'React', 'TypeScript', 'Firebase'],
  },
  {
    title: 'Outils de Gestion (SaaS)',
    icon: Database,
    description: 'Digitalisez vos processus internes : stocks, membres, facturation et rapports, dans un seul outil fiable.',
    skills: ['Systèmes ERP (ex : AgriZeri)', 'Plateformes RH & membres', 'Factures & PDF automatiques', 'Rapports & statistiques'],
    techs: ['Laravel', 'Spring Boot', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'Innovation & Conseil',
    icon: Rocket,
    description: 'IA, cloud et déploiement continu : je vous accompagne de l\'idée jusqu\'à la mise en production.',
    skills: ['Intégration d\'IA (matching, génération)', 'Architecture Cloud (Azure, Firebase)', 'CI/CD & déploiement automatisé', 'Accompagnement de A à Z'],
    techs: ['Python', 'FastAPI', 'Docker', 'GitHub Actions'],
  },
];

const stack = [
  { name: 'Laravel', icon: 'fab fa-laravel', color: '#ff2d20' },
  { name: 'React', icon: 'fab fa-react', color: '#61dafb' },
  { name: 'Next.js', icon: 'fas fa-bolt', color: '#111827' },
  { name: 'Angular', icon: 'fab fa-angular', color: '#dd0031' },
  { name: 'Spring Boot', icon: 'fab fa-java', color: '#ed8b00' },
  { name: 'TypeScript', icon: 'fab fa-js', color: '#3178c6' },
  { name: 'PHP', icon: 'fab fa-php', color: '#777bb4' },
  { name: 'Python', icon: 'fab fa-python', color: '#3776ab' },
  { name: 'MySQL', icon: 'fas fa-database', color: '#00758f' },
  { name: 'PostgreSQL', icon: 'fas fa-database', color: '#336791' },
  { name: 'Docker', icon: 'fab fa-docker', color: '#2496ed' },
  { name: 'Firebase', icon: 'fas fa-fire', color: '#ffca28' },
  { name: 'Azure', icon: 'fas fa-cloud', color: '#0078d4' },
  { name: 'Git & GitHub', icon: 'fab fa-github', color: '#111827' },
];

const process = [
  { icon: Search, title: 'Analyse', text: 'Comprendre le besoin et les enjeux métiers' },
  { icon: PenTool, title: 'Conception', text: 'Maquettes UI/UX et architecture technique' },
  { icon: Code2, title: 'Développement', text: 'Code propre, testé et documenté' },
  { icon: CloudUpload, title: 'Déploiement', text: 'Mise en production et suivi continu' },
];

const Skills = () => {
  const scrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <Section id="skills" className="bg-white relative overflow-hidden" title="Comment je peux vous aider" subtitle="Mes Services">
      {/* Décorations d'arrière-plan */}
      <div className="absolute top-[15%] left-[-5%] w-[320px] h-[320px] bg-secondary/5 rounded-full mix-blend-multiply filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-5%] w-[320px] h-[320px] bg-emerald-100/60 rounded-full mix-blend-multiply filter blur-3xl pointer-events-none"></div>

      <p className="text-center text-lg text-gray-600 max-w-2xl mx-auto -mt-8 mb-14 relative">
        Quatre domaines d'intervention, un même objectif : des produits digitaux utiles, performants et maintenables.
      </p>

      {/* Cartes de services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="relative bg-white p-8 rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-secondary/15 hover:border-secondary/40 group"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-emerald-300 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
              <span className="absolute -top-2 right-4 text-7xl font-extrabold text-gray-50 group-hover:text-secondary/10 transition-colors select-none" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary/15 to-emerald-100 flex items-center justify-center mb-5 transition-all duration-300 group-hover:from-secondary group-hover:to-emerald-400 group-hover:rotate-3 group-hover:shadow-lg group-hover:shadow-secondary/30">
                <Icon className="w-7 h-7 text-secondary transition-colors duration-300 group-hover:text-white" />
              </div>

              <h4 className="relative text-xl font-bold mb-2 text-dark">{service.title}</h4>
              <p className="relative text-sm text-gray-500 leading-relaxed mb-5">{service.description}</p>

              <ul className="relative space-y-2.5 mb-6">
                {service.skills.map((skill) => (
                  <li key={skill} className="flex items-start text-gray-600 text-[15px]">
                    <span className="w-5 h-5 rounded-full bg-secondary/10 flex items-center justify-center mr-2.5 mt-0.5 shrink-0">
                      <Check className="w-3 h-3 text-secondary" />
                    </span>
                    <span className="leading-tight">{skill}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-auto">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {service.techs.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 bg-gray-50 border border-gray-100 text-xs font-semibold text-gray-500 rounded-full group-hover:border-secondary/30 group-hover:text-secondary transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  onClick={scrollToProjects}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:gap-3 transition-all"
                >
                  Voir des exemples <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Bandeau défilant des technologies */}
      <div className="mt-20 relative">
        <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-6">Ma stack technique</p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-4 w-max animate-marquee hover:[animation-play-state:paused]">
            {[...stack, ...stack].map((tech, i) => (
              <span
                key={`${tech.name}-${i}`}
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl font-semibold text-gray-700 whitespace-nowrap hover:border-secondary/40 hover:bg-secondary/5 transition-colors"
              >
                <i className={`${tech.icon} text-xl`} style={{ color: tech.color }}></i>
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Processus de travail */}
      <div className="mt-20 relative">
        <p className="text-center text-sm font-bold tracking-widest uppercase text-gray-400 mb-8">Ma méthode de travail</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-7 left-[12%] right-[12%] border-t-2 border-dashed border-secondary/25" aria-hidden="true"></div>
          {process.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.12 }}
                className="relative text-center px-2"
              >
                <div className="relative z-10 w-14 h-14 mx-auto rounded-full bg-white border-2 border-secondary/30 flex items-center justify-center shadow-sm">
                  <Icon className="w-6 h-6 text-secondary" />
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-secondary text-white text-[11px] font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h5 className="font-bold text-dark mt-4 mb-1">{step.title}</h5>
                <p className="text-sm text-gray-500 leading-snug">{step.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default Skills;
