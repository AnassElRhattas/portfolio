import Section from './Section';

const About = () => {
  return (
    <Section id="about" className="bg-light" title="Qui suis-je ?" subtitle="À Propos">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          En tant que partenaire technologique, j'accompagne les entreprises et les porteurs de projets dans la création de solutions digitales sur mesure. Mon approche va au-delà du simple développement : je m'engage à comprendre vos enjeux métiers pour concevoir des outils qui apportent un réel retour sur investissement.
        </p>
        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          De l'analyse de vos besoins jusqu'au déploiement final, je conçois des applications fiables, sécurisées et évolutives. Qu'il s'agisse de digitaliser vos processus internes, de lancer une plateforme e-commerce ou de créer une application métier, je m'investis pleinement pour faire de votre projet un succès.
        </p>
        <div className="inline-flex gap-4">
          <div className="bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center hover:border-secondary transition-colors cursor-default">
            <span className="text-secondary font-bold text-3xl mb-1">+2</span>
            <span className="text-gray-500 text-sm font-medium">Années d'Expérience</span>
          </div>
          <div className="bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center hover:border-secondary transition-colors cursor-default">
            <span className="text-secondary font-bold text-3xl mb-1">+6</span>
            <span className="text-gray-500 text-sm font-medium">Clients Satisfaits</span>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
