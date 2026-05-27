import Section from './Section';

const Clients = () => {
  const logos = [
    { src: '/assets/clients/client1.png', alt: 'Client AASTKD' },
    { src: '/assets/clients/client2.png', alt: 'Client Agri Zeri' },
    { src: '/assets/clients/client3.png', alt: 'Client Yadag' },
    { src: '/assets/clients/client4.png', alt: 'Client R' },
  ];

  return (
    <Section id="clients" className="bg-white overflow-hidden" title="Ils m'ont fait confiance" subtitle="Partenaires">
      
      {/* Marquee Wrapper */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Gradients pour cacher les bords (optionnel, donne un effet pro) */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* Inner track that animates */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          
          {/* Première série de logos */}
          <div className="flex gap-6 md:gap-10 px-3 md:px-5">
            {logos.map((logo, idx) => (
              <div key={`logo-1-${idx}`} className="w-36 md:w-48 h-32 flex items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-secondary hover:shadow-md transition-all grayscale opacity-70 hover:opacity-100 hover:grayscale-0 cursor-pointer group flex-shrink-0">
                <img src={logo.src} alt={logo.alt} className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110" />
              </div>
            ))}
          </div>

          {/* Deuxième série de logos (pour l'effet de boucle infinie) */}
          <div className="flex gap-6 md:gap-10 px-3 md:px-5">
            {logos.map((logo, idx) => (
              <div key={`logo-2-${idx}`} className="w-36 md:w-48 h-32 flex items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-secondary hover:shadow-md transition-all grayscale opacity-70 hover:opacity-100 hover:grayscale-0 cursor-pointer group flex-shrink-0">
                <img src={logo.src} alt={logo.alt} className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110" />
              </div>
            ))}
          </div>

          {/* Troisième série pour garantir qu'il n'y a pas de blanc sur grand écran */}
          <div className="flex gap-6 md:gap-10 px-3 md:px-5">
            {logos.map((logo, idx) => (
              <div key={`logo-3-${idx}`} className="w-36 md:w-48 h-32 flex items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-secondary hover:shadow-md transition-all grayscale opacity-70 hover:opacity-100 hover:grayscale-0 cursor-pointer group flex-shrink-0">
                <img src={logo.src} alt={logo.alt} className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110" />
              </div>
            ))}
          </div>
          
          {/* Quatrième série */}
          <div className="flex gap-6 md:gap-10 px-3 md:px-5">
            {logos.map((logo, idx) => (
              <div key={`logo-4-${idx}`} className="w-36 md:w-48 h-32 flex items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-secondary hover:shadow-md transition-all grayscale opacity-70 hover:opacity-100 hover:grayscale-0 cursor-pointer group flex-shrink-0">
                <img src={logo.src} alt={logo.alt} className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110" />
              </div>
            ))}
          </div>

        </div>
      </div>
    </Section>
  );
};

export default Clients;
