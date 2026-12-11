import { motion } from 'framer-motion';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const About = () => {
  return (
    <section id="about" className="bg-white text-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        {/* En-tête éditorial */}
        <motion.div {...fadeUp} className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
          <span>01 — À propos</span>
          <span className="hidden sm:inline">El Jadida, Maroc</span>
          <span>Édition 2026</span>
        </motion.div>

        <motion.h2
          {...fadeUp}
          className="mt-10 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight max-w-4xl"
        >
          Je construis des produits web,{' '}
          <span className="font-serif italic font-medium text-secondary">de l’idée</span>{' '}
          jusqu’à la mise en ligne.
        </motion.h2>

        <div className="mt-14 lg:mt-20 grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Portrait + légende, colonne étroite */}
          <motion.figure {...fadeUp} className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="relative">
                <div className="absolute -inset-0 translate-x-3 translate-y-3 border border-secondary/50 pointer-events-none" aria-hidden="true"></div>
                <div className="relative overflow-hidden">
                <img
                  src="/assets/profile.jpeg"
                  alt="Portrait d'Anass El Rhattas"
                  className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 hover:scale-[1.03] transition duration-700"
                />
                </div>
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between border-b border-gray-300 pb-3">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500">Fig. 01 — L’auteur</span>
                <span className="text-sm font-bold tracking-wide">EL RHATTAS<span className="text-secondary">.</span></span>
              </figcaption>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                Étudiant en Master 2 d’ingénierie logicielle le jour, développeur
                full stack le reste du temps. Dix projets construits, un déployé en
                production sur Azure, et une conviction : un bon produit se juge à
                l’usage, pas à la démo.
              </p>
            </div>
          </motion.figure>

          {/* Texte + fiche technique */}
          <div className="lg:col-span-8">
            <motion.p {...fadeUp} className="text-xl sm:text-2xl leading-relaxed text-gray-800">
              <span className="float-left mr-3 mt-2 font-serif italic text-6xl sm:text-7xl font-medium leading-[0.75] text-secondary">D</span>
              éveloppeur web full stack, je travaille aussi bien sur l’interface
              que sur le serveur : <strong className="font-bold text-dark">Laravel</strong> et{' '}
              <strong className="font-bold text-dark">Spring Boot</strong> côté back-end,{' '}
              <strong className="font-bold text-dark">React</strong>,{' '}
              <strong className="font-bold text-dark">Next.js</strong> et{' '}
              <strong className="font-bold text-dark">Angular</strong> côté front-end.
              Ce qui m’intéresse n’est pas d’empiler les technologies, mais de
              choisir celle qui sert le produit — puis de le mener jusqu’au bout :
              conception, développement, tests, déploiement.
            </motion.p>

            <motion.p {...fadeUp} className="mt-6 text-lg leading-relaxed text-gray-600">
              En janvier 2027, je rejoins une entreprise pour mon stage de fin
              d’études. J’y apporte une pratique déjà réelle du développement —
              projets clients, applications complètes, CI/CD — et l’envie de
              travailler au sein d’une équipe qui livre.
            </motion.p>

            {/* Chiffres en ligne, séparés par des filets */}
            <motion.div {...fadeUp} className="mt-12 grid grid-cols-2 sm:grid-cols-4 border-y border-gray-300 divide-x divide-gray-300">
              {[
                ['+2', 'ans de pratique'],
                ['10+', 'projets réalisés'],
                ['+6', 'clients accompagnés'],
                ['17', 'dépôts GitHub'],
              ].map(([value, label], i) => (
                <div key={label} className={`py-6 ${i === 0 ? 'pr-4' : 'px-4'}`}>
                  <div className="text-4xl sm:text-5xl font-extrabold tracking-tight hover:text-secondary transition-colors">{value}</div>
                  <div className="mt-1 font-mono text-[11px] tracking-[0.15em] uppercase text-gray-500">{label}</div>
                </div>
              ))}
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
