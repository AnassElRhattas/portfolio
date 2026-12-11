import { motion } from 'framer-motion';

// Ajouter un partenaire = une ligne ici. La liste défile en continu,
// donc la section garde la même hauteur quel que soit leur nombre.
const logos = [
  { src: '/assets/clients/client1.png', name: 'AASTKD' },
  { src: '/assets/clients/client2.png', name: 'Agri Zeri' },
  { src: '/assets/clients/client3.png', name: 'Yadag' },
  { src: '/assets/clients/client4.png', name: 'R' },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const Clients = () => {
  // Répété pour remplir la largeur et boucler sans trou, même avec peu de logos
  const row = [...logos, ...logos, ...logos];

  return (
    <section id="clients" className="bg-white text-dark scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <motion.div {...fadeUp} className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
          <span>Interlude — Partenaires</span>
          <span className="hidden sm:inline">Ils m’ont fait confiance</span>
          <span>Édition 2026</span>
        </motion.div>

        <motion.h2 {...fadeUp} className="mt-10 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight max-w-4xl">
          Ils m’ont fait{' '}
          <span className="font-serif italic font-medium text-secondary">confiance.</span>
        </motion.h2>

        <motion.p {...fadeUp} className="mt-6 text-lg sm:text-xl leading-relaxed text-gray-600 max-w-2xl">
          Clubs, entreprises et projets clients qui m’ont confié leur présence
          en ligne — et qui l’utilisent encore.
        </motion.p>
      </div>

      {/* Liste défilante des partenaires, pleine largeur, pause au survol */}
      <motion.div
        {...fadeUp}
        className="relative border-y border-gray-300 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...row, ...row].map((logo, i) => (
            <figure
              key={`${logo.src}-${i}`}
              className="group w-56 sm:w-64 shrink-0 border-r border-gray-300 px-6 py-10 flex flex-col items-center justify-between gap-8 hover:bg-emerald-50/60 transition-colors"
              aria-hidden={i >= logos.length}
            >
              <div className="h-24 flex items-center justify-center">
                <img
                  src={logo.src}
                  alt={i < logos.length ? `Logo ${logo.name}` : ''}
                  loading="lazy"
                  className="max-h-full max-w-[150px] object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition duration-500"
                />
              </div>
              <figcaption className="w-full flex items-baseline justify-between border-t border-gray-200 pt-3">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500 group-hover:text-secondary transition-colors">
                  {logo.name}
                </span>
                <span className="font-mono text-[11px] text-gray-400">
                  /{String((i % logos.length) + 1).padStart(2, '0')}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="py-6 font-mono text-[11px] tracking-[0.25em] uppercase text-gray-400">
          {logos.length} partenaires — la liste défile, survolez pour la figer
        </p>
      </div>
    </section>
  );
};

export default Clients;
