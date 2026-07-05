import Section from './Section';
import { Monitor, ShoppingCart, Database, Rocket } from 'lucide-react';

const Skills = () => {
  const serviceCategories = [
    {
      title: 'Développement Sur Mesure',
      icon: <Monitor className="w-8 h-8 text-secondary mb-4" />,
      skills: ['Applications Web & Mobiles', 'Interfaces intuitives (UI/UX)', 'Performance & Rapidité', 'Tech: React, Tailwind CSS']
    },
    {
      title: 'Solutions E-commerce',
      icon: <ShoppingCart className="w-8 h-8 text-secondary mb-4" />,
      skills: ['Boutiques en ligne optimisées', 'Gestion des commandes (WhatsApp)', 'Tableaux de bord (POS)', 'Vente multi-canal']
    },
    {
      title: 'Outils de Gestion (SaaS)',
      icon: <Database className="w-8 h-8 text-secondary mb-4" />,
      skills: ['Systèmes ERP (ex: AgriZeri)', 'Plateformes RH', 'Génération de factures & PDF', 'Tech: Laravel, MySQL']
    },
    {
      title: 'Innovation & Conseil',
      icon: <Rocket className="w-8 h-8 text-secondary mb-4" />,
      skills: ['Intégration d\'IA', 'Architecture Cloud (Firebase)', 'Déploiement & Maintenance', 'Accompagnement de A à Z']
    }
  ];

  return (
    <Section id="skills" className="bg-white relative overflow-hidden" title="Comment je peux vous aider" subtitle="Mes Services">
      {/* Background decoration */}
      <div className="absolute top-[20%] left-[-5%] w-[300px] h-[300px] bg-secondary/5 rounded-full mix-blend-multiply filter blur-3xl"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {serviceCategories.map((category, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-secondary transition-all hover:shadow-md group">
            <div className="transform group-hover:scale-110 transition-transform duration-300">
              {category.icon}
            </div>
            <h4 className="text-xl font-bold mb-4 text-dark">{category.title}</h4>
            <ul className="space-y-3">
              {category.skills.map((skill, idx) => (
                <li key={idx} className="flex items-start text-gray-600">
                  <span className="w-2 h-2 bg-secondary rounded-full mr-3 mt-2 flex-shrink-0 opacity-70"></span>
                  <span className="leading-tight">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
