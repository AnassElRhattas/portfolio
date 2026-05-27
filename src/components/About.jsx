import Section from './Section';

const About = () => {
  return (
    <Section id="about" className="bg-light" title="Qui suis-je ?" subtitle="À Propos">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          Je suis un développeur passionné par la création d'applications web et mobiles modernes, performantes et intuitives. J'aime concevoir des solutions réelles avec des technologies modernes tout en mettant l'accent sur l'expérience utilisateur et la performance.
        </p>
        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          Mon objectif est de résoudre des problèmes complexes grâce à du code propre, maintenable et scalable. Que ce soit pour une application interne d'entreprise, une plateforme e-commerce ou une application mobile offline-first, je m'investis pleinement dans chaque projet.
        </p>
        <div className="inline-flex gap-4">
          <div className="bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
            <span className="text-secondary font-bold text-3xl mb-1">+2</span>
            <span className="text-gray-500 text-sm font-medium">Années d'Expérience</span>
          </div>
          <div className="bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
            <span className="text-secondary font-bold text-3xl mb-1">6</span>
            <span className="text-gray-500 text-sm font-medium">Projets Majeurs</span>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
