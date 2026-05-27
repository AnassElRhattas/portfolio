import Section from './Section';
import { Monitor, Server, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Monitor className="w-8 h-8 text-secondary mb-4" />,
      skills: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'Alpine.js', 'HTML5 / CSS3', 'Bootstrap']
    },
    {
      title: 'Backend Development',
      icon: <Server className="w-8 h-8 text-secondary mb-4" />,
      skills: ['Laravel (PHP)', 'Django (Python)', 'Node.js', 'WebSockets / Channels', 'RESTful APIs']
    },
    {
      title: 'Base de Données',
      icon: <Database className="w-8 h-8 text-secondary mb-4" />,
      skills: ['MySQL', 'PostgreSQL', 'Redis', 'Firebase (Firestore)']
    },
    {
      title: 'Outils & DevOps',
      icon: <Wrench className="w-8 h-8 text-secondary mb-4" />,
      skills: ['Git & GitHub', 'Docker', 'Postman', 'Figma', 'Méthodes Agiles']
    }
  ];

  return (
    <Section id="skills" className="bg-white relative overflow-hidden" title="Ce que je maîtrise" subtitle="Compétences">
      {/* Background decoration */}
      <div className="absolute top-[20%] left-[-5%] w-[300px] h-[300px] bg-secondary/5 rounded-full mix-blend-multiply filter blur-3xl"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-secondary transition-all hover:shadow-md group">
            <div className="transform group-hover:scale-110 transition-transform duration-300">
              {category.icon}
            </div>
            <h4 className="text-xl font-bold mb-4 text-dark">{category.title}</h4>
            <ul className="space-y-3">
              {category.skills.map((skill, idx) => (
                <li key={idx} className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-secondary rounded-full mr-3 opacity-70"></span>
                  {skill}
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
