import Section from './Section';

const stats = [
  { value: '+2', label: "Années d'expérience" },
  { value: '10', label: 'Projets réalisés' },
  { value: '+6', label: 'Clients satisfaits' },
];

const About = () => {
  return (
    <Section id="about" className="bg-light" title="Qui suis-je ?" subtitle="À Propos">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          Étudiant en Master 2 Ingénierie Logicielle et développeur Web Full Stack, je conçois des applications complètes — de la base de données à l'interface — avec Laravel, React, Next.js et Spring Boot.
        </p>
        <p className="text-lg text-gray-600 leading-relaxed mb-10">
          De l'analyse des besoins jusqu'au déploiement, je m'engage à comprendre les enjeux métiers pour livrer des outils fiables, sécurisés et évolutifs : plateformes de gestion, e-commerce, e-learning ou applications augmentées par l'IA.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white px-6 py-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/10 hover:border-secondary/40 cursor-default"
            >
              <span className="text-secondary font-extrabold text-4xl mb-1">{stat.value}</span>
              <span className="text-gray-500 text-sm font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default About;
