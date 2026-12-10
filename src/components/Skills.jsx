import Section from './Section';
import { Monitor, ShoppingCart, Database, Rocket, Check } from 'lucide-react';

const Skills = () => {
  const serviceCategories = [
    {
      title: 'Développement Sur Mesure',
      icon: Monitor,
      skills: ['Applications Web & Mobiles', 'Interfaces intuitives (UI/UX)', 'Performance & Rapidité', 'Tech: React, Tailwind CSS']
    },
    {
      title: 'Solutions E-commerce',
      icon: ShoppingCart,
      skills: ['Boutiques en ligne optimisées', 'Gestion des commandes (WhatsApp)', 'Tableaux de bord (POS)', 'Vente multi-canal']
    },
    {
      title: 'Outils de Gestion (SaaS)',
      icon: Database,
      skills: ['Systèmes ERP (ex: AgriZeri)', 'Plateformes RH', 'Génération de factures & PDF', 'Tech: Laravel, MySQL']
    },
    {
      title: 'Innovation & Conseil',
      icon: Rocket,
      skills: ['Intégration d\'IA', 'Architecture Cloud (Firebase, Azure)', 'Déploiement & Maintenance', 'Accompagnement de A à Z']
    }
  ];

  return (
    <Section id="skills" className="bg-white relative overflow-hidden" title="Comment je peux vous aider" subtitle="Mes Services">
      {/* Background decoration */}
      <div className="absolute top-[20%] left-[-5%] w-[300px] h-[300px] bg-secondary/5 rounded-full mix-blend-multiply filter blur-3xl"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {serviceCategories.map((category) => {
          const Icon = category.icon;
          return (
            <div
              key={category.title}
              className="relative bg-white p-8 rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-secondary/10 hover:border-secondary/40 group"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-emerald-300 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-secondary group-hover:rotate-3">
                <Icon className="w-7 h-7 text-secondary transition-colors duration-300 group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold mb-4 text-dark">{category.title}</h4>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-start text-gray-600">
                    <Check className="w-4 h-4 text-secondary mr-2.5 mt-1 shrink-0" />
                    <span className="leading-tight">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default Skills;
