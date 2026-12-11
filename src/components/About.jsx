import { motion } from 'framer-motion';

const facts = [
  { label: 'Formation', value: 'Master 2 — Ingénierie Logicielle, Faculté des Sciences, Agadir' },
  { label: 'Profil', value: 'Développeur Web Full Stack' },
  { label: 'Stack principal', value: 'Laravel · React · Next.js · Angular · Spring Boot' },
  { label: 'Localisation', value: 'Agadir, Maroc — mobilité Casablanca, France' },
  { label: 'Disponibilité', value: 'Stage PFE dès janvier 2027, 4 à 6 mois' },
];

const principles = [
  {
    n: 'I',
    title: 'Partir du besoin, pas de la technologie',
    text: "Avant d'écrire une ligne de code, je veux comprendre à quoi le produit doit servir et pour qui. La stack vient après, jamais avant.",
  },
  {
    n: 'II',
    title: 'Livrer quelque chose qui tourne',
    text: "Un projet n'est terminé que lorsqu'il est déployé, testé et utilisable par de vraies personnes — pas quand il compile sur ma machine.",
  },
  {
    n: 'III',
    title: 'Écrire du code que les autres peuvent reprendre',
    text: 'Structure claire, noms explicites, documentation courte mais réelle. Le code se lit plus souvent qu\u2019il ne s\u2019écrit.',
  },
];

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
          <span className="hidden sm:inline">Agadir, Maroc</span>
          <span>Édition 2026</span>
        </motion.div>

        <motion.h2
          {...fadeUp}
          className="mt-10 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight max-w-4xl"
        >
          Je construis des produits web,{' '}
          <span className="font-serif italic font-medium text-secondary">de l\u2019idée</span>{' '}
          jusqu\u2019à la mise en ligne.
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
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500">Fig. 01 — L\u2019auteur</span>
                <span className="text-sm font-bold tracking-wide">EL RHATTAS<span className="text-secondary">.</span></span>
              </figcaption>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                Étudiant en Master 2 d\u2019ingénierie logicielle le jour, développeur
                full stack le reste du temps. Dix projets construits, un déployé en
                production sur Azure, et une conviction : un bon produit se juge à
                l\u2019usage, pas à la démo.
              </p>
            </div>
          </motion.figure>

          {/* Texte + fiche technique */}
          <div className="lg:col-span-8">
            <motion.p {...fadeUp} className="text-xl sm:text-2xl leading-relaxed text-gray-800">
              <span className="float-left mr-3 mt-2 font-serif italic text-6xl sm:text-7xl font-medium leading-[0.75] text-secondary">D</span>
              éveloppeur web full stack, je travaille aussi bien sur l\u2019interface
              que sur le serveur : <strong className="font-bold text-dark">Laravel</strong> et{' '}
              <strong className="font-bold text-dark">Spring Boot</strong> côté back-end,{' '}
              <strong className="font-bold text-dark">React</strong>,{' '}
              <strong className="font-bold text-dark">Next.js</strong> et{' '}
              <strong className="font-bold text-dark">Angular</strong> côté front-end.
              Ce qui m\u2019intéresse n\u2019est pas d\u2019empiler les technologies, mais de
              choisir celle qui sert le produit — puis de le mener jusqu\u2019au bout :
              conception, développement, tests, déploiement.
            </motion.p>

            <motion.p {...fadeUp} className="mt-6 text-lg leading-relaxed text-gray-600">
              En janvier 2027, je rejoins une entreprise pour mon stage de fin
              d\u2019études. J\u2019y apporte une pratique déjà réelle du développement —
              projets clients, applications complètes, CI/CD — et l\u2019envie de
              travailler au sein d\u2019une équipe qui livre.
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

            {/* Fiche technique */}
            <motion.dl {...fadeUp} className="mt-12">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="group grid sm:grid-cols-12 gap-1 sm:gap-6 border-b border-gray-200 py-4 px-2 -mx-2 first:border-t hover:bg-emerald-50/60 transition-colors"
                >
                  <dt className="sm:col-span-3 font-mono text-[11px] tracking-[0.25em] uppercase text-gray-500 group-hover:text-secondary transition-colors pt-1">
                    {fact.label}
                  </dt>
                  <dd className="sm:col-span-9 text-base sm:text-lg font-medium text-gray-800 flex items-center gap-2.5">
                    {fact.label === 'Disponibilité' && (
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                      </span>
                    )}
                    {fact.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>

        {/* Principes, liste numérotée sans cartes */}
        <motion.div {...fadeUp} className="mt-20 lg:mt-28 border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
          <span>Principes de travail</span>
          <span className="hidden sm:inline">Trois règles, pas plus</span>
        </motion.div>

        <div>
          {principles.map((p, i) => (
            <motion.article
              key={p.n}
              {...fadeUp}
              transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
              className="group grid md:grid-cols-12 gap-3 md:gap-8 border-b border-gray-200 py-8 lg:py-10 px-2 -mx-2 hover:bg-emerald-50/60 transition-colors"
            >
              <div className="md:col-span-2 font-serif italic text-3xl text-gray-300 group-hover:text-secondary transition-colors">
                {p.n}.
              </div>
              <h3 className="md:col-span-4 text-2xl font-bold leading-snug tracking-tight">{p.title}</h3>
              <p className="md:col-span-6 text-base sm:text-lg leading-relaxed text-gray-600">{p.text}</p>
            </motion.article>
          ))}
        </div>

        {/* Signature */}
        <motion.div {...fadeUp} className="mt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="font-serif italic text-2xl text-gray-700">— Anass El Rhattas</p>
          <a
            href="mailto:anasselrhattas7@gmail.com"
            className="font-mono text-sm tracking-wide text-dark underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors"
          >
            anasselrhattas7@gmail.com
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
