import { motion } from 'framer-motion';
import { ArrowRight, Search, PenTool, Code2, CloudUpload } from 'lucide-react';

const services = [
  {
    title: 'Développement Sur Mesure',
    description: 'Des applications web et mobiles pensées pour vos utilisateurs, rapides et agréables à utiliser au quotidien.',
    skills: ['Applications Web & Mobiles', 'Interfaces intuitives (UI/UX)', 'Performance & Rapidité', 'APIs REST sécurisées'],
    techs: ['React', 'Next.js', 'Angular', 'Tailwind CSS'],
  },
  {
    title: 'Solutions E-commerce',
    description: 'Des boutiques en ligne qui vendent : catalogue, panier, commandes et suivi, sans friction pour le client.',
    skills: ['Boutiques en ligne optimisées', 'Commandes via WhatsApp', 'Tableaux de bord (POS)', 'Paiement & suivi de commande'],
    techs: ['Laravel', 'React', 'TypeScript', 'Firebase'],
  },
  {
    title: 'Outils de Gestion (SaaS)',
    description: 'Digitalisez vos processus internes : stocks, membres, facturation et rapports, dans un seul outil fiable.',
    skills: ['Systèmes ERP (ex : AgriZeri)', 'Plateformes RH & membres', 'Factures & PDF automatiques', 'Rapports & statistiques'],
    techs: ['Laravel', 'Spring Boot', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'Innovation & Conseil',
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
    <section id="skills" className="bg-white text-dark scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        {/* En-tête éditorial, même langue que la section À propos */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500"
        >
          <span>02 — Mes services</span>
          <span className="hidden sm:inline">Quatre domaines</span>
          <span>Édition 2026</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-10 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight max-w-4xl"
        >
          Comment je peux{' '}
          <span className="font-serif italic font-medium text-secondary">vous aider</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-6 text-lg sm:text-xl leading-relaxed text-gray-600 max-w-2xl"
        >
          Quatre domaines d'intervention, un même objectif : des produits digitaux
          utiles, performants et maintenables.
        </motion.p>

        {/* Index des services : lignes éditoriales, sans cartes */}
        <div className="mt-14 lg:mt-20 border-t border-gray-300">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
              className="group grid lg:grid-cols-12 gap-4 lg:gap-8 border-b border-gray-300 py-9 lg:py-12 px-2 -mx-2 hover:bg-emerald-50/60 transition-colors"
            >
              <div className="lg:col-span-1 font-mono text-sm tracking-[0.2em] text-gray-400 group-hover:text-secondary transition-colors pt-2">
                /{String(index + 1).padStart(2, '0')}
              </div>

              <div className="lg:col-span-4">
                <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                  {service.title}
                </h3>
                <p className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500">
                  {service.techs.join(' · ')}
                </p>
              </div>

              <div className="lg:col-span-5">
                <p className="text-lg leading-relaxed text-gray-700">{service.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {service.skills.map((skill) => (
                    <li key={skill} className="text-base text-gray-600">
                      <span className="text-secondary font-bold mr-2">—</span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 lg:text-right">
                <button
                  onClick={scrollToProjects}
                  className="inline-flex items-center gap-2 font-mono text-sm tracking-wide text-dark underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors"
                >
                  Exemples
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.article>
          ))}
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
      </div>
    </section>
  );
};

export default Skills;
