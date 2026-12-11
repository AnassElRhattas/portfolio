import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const rows = [
  { label: 'Disponibilité', value: 'Stage PFE dès janvier 2027 — 4 à 6 mois', dot: true },
  { label: 'Localisation', value: 'El Jadida, Maroc — mobilité Casablanca et France' },
  { label: 'Réponse', value: 'Sous 24 heures, en général bien avant' },
];

const Contact = () => {
  return (
    <section id="contact" className="bg-white text-dark scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <motion.div {...fadeUp} className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
          <span>04 — Contact</span>
          <span className="hidden sm:inline">Dernière page</span>
          <span>Édition 2026</span>
        </motion.div>

        <motion.h2 {...fadeUp} className="mt-10 text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-[1.0] tracking-tight">
          Travaillons{' '}
          <span className="font-serif italic font-medium text-secondary">ensemble.</span>
        </motion.h2>

        <motion.p {...fadeUp} className="mt-8 text-lg sm:text-xl leading-relaxed text-gray-600 max-w-2xl">
          Vous cherchez un stagiaire PFE qui a déjà livré de vrais produits ?
          Écrivez-moi — un e-mail suffit, je m'occupe du reste.
        </motion.p>

        {/* L'e-mail en très grand, comme une signature */}
        <motion.a
          {...fadeUp}
          href="mailto:anasselrhattas6@gmail.com?subject=Stage%20PFE%20—%20Anass%20El%20Rhattas"
          className="group mt-12 inline-flex items-baseline gap-3 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight break-all"
        >
          <span className="underline decoration-secondary decoration-[3px] underline-offset-[10px] group-hover:text-secondary transition-colors">
            anasselrhattas6@gmail.com
          </span>
          <ArrowUpRight className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 text-secondary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </motion.a>

        <div className="mt-16 grid lg:grid-cols-12 gap-12">
          {/* Fiche pratique */}
          <motion.dl {...fadeUp} className="lg:col-span-7">
            {rows.map((row) => (
              <div key={row.label} className="group grid sm:grid-cols-12 gap-1 sm:gap-6 border-b border-gray-200 py-4 px-2 -mx-2 first:border-t hover:bg-emerald-50/60 transition-colors">
                <dt className="sm:col-span-3 font-mono text-[11px] tracking-[0.25em] uppercase text-gray-500 group-hover:text-secondary transition-colors pt-1">
                  {row.label}
                </dt>
                <dd className="sm:col-span-9 text-base sm:text-lg font-medium text-gray-800 flex items-center gap-2.5">
                  {row.dot && (
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                    </span>
                  )}
                  {row.value}
                </dd>
              </div>
            ))}
          </motion.dl>

          {/* Liens en index */}
          <motion.nav {...fadeUp} aria-label="Autres moyens de contact" className="lg:col-span-5">
            <ul className="border-t border-gray-200">
              {[
                { name: 'GitHub', detail: '17 dépôts publics', href: 'https://github.com/AnassElRhattas' },
                { name: 'LinkedIn', detail: 'Parcours et recommandations', href: 'https://www.linkedin.com/in/anass-el-rhattas-419696307/' },
              ].map((link) => (
                <li key={link.name} className="border-b border-gray-200">
                  <a href={link.href} target="_blank" rel="noreferrer" className="group flex items-baseline justify-between py-5 px-2 -mx-2 hover:bg-emerald-50/60 transition-colors">
                    <span className="text-2xl font-extrabold tracking-tight group-hover:translate-x-2 transition-transform duration-300">{link.name}</span>
                    <span className="flex items-center gap-3">
                      <span className="hidden sm:inline font-mono text-[11px] tracking-[0.15em] uppercase text-gray-500">{link.detail}</span>
                      <ArrowUpRight className="w-5 h-5 text-secondary" />
                    </span>
                  </a>
                </li>
              ))}
              <li className="border-b border-gray-200">
                <Link to="/cv" className="group flex items-baseline justify-between py-5 px-2 -mx-2 hover:bg-emerald-50/60 transition-colors">
                  <span className="text-2xl font-extrabold tracking-tight group-hover:translate-x-2 transition-transform duration-300">Mon CV</span>
                  <span className="flex items-center gap-3">
                    <span className="hidden sm:inline font-mono text-[11px] tracking-[0.15em] uppercase text-gray-500">Version complète</span>
                    <ArrowRight className="w-5 h-5 text-secondary" />
                  </span>
                </Link>
              </li>
            </ul>
          </motion.nav>
        </div>
      </div>
    </section>
  );
};

export default Contact;
