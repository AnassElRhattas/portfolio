import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, CalendarCheck, Mail, Lightbulb, ShieldCheck, Rocket } from 'lucide-react';
import Section from './Section';

const infos = [
  { icon: GraduationCap, label: 'Formation', value: 'Master 2 — Ingénierie Logicielle, Agadir' },
  { icon: Briefcase, label: 'Profil', value: 'Développeur Web Full Stack' },
  { icon: MapPin, label: 'Localisation', value: 'Agadir — mobilité Casablanca' },
  { icon: CalendarCheck, label: 'Disponibilité', value: 'Stage PFE dès janvier 2027 (4 à 6 mois)' },
];

const strengths = [
  {
    icon: Lightbulb,
    title: 'Vision produit',
    text: 'Je pars du besoin métier avant la technique : chaque fonctionnalité doit servir un objectif clair.',
  },
  {
    icon: ShieldCheck,
    title: 'Code propre & testé',
    text: 'Architecture claire, tests et règles de sécurité dès la conception, pas en rustine.',
  },
  {
    icon: Rocket,
    title: 'Jusqu\'en production',
    text: 'CI/CD, déploiement cloud et suivi : je livre des applications réellement utilisées, pas des démos.',
  },
];

const stats = [
  { value: 2, prefix: '+', label: "Années d'expérience" },
  { value: 10, prefix: '', label: 'Projets réalisés' },
  { value: 6, prefix: '+', label: 'Clients satisfaits' },
  { value: 17, prefix: '', label: 'Dépôts GitHub publics' },
];

const Counter = ({ value, prefix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
    </span>
  );
};

const About = () => {
  return (
    <Section id="about" className="bg-light relative overflow-hidden" title="Qui suis-je ?" subtitle="À Propos">
      <div className="absolute top-[10%] right-[-6%] w-[340px] h-[340px] bg-secondary/5 rounded-full mix-blend-multiply filter blur-3xl pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start relative">
        {/* Carte profil */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-2"
        >
          <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden group">
            <div className="h-24 bg-gradient-to-r from-secondary via-emerald-400 to-teal-300"></div>
            <div className="px-8 pb-8 -mt-14 text-center">
              <img
                src="/assets/profile.jpeg"
                alt="Anass El Rhattas"
                className="w-28 h-28 object-cover rounded-full border-4 border-white shadow-lg mx-auto transition-transform duration-500 group-hover:scale-105"
              />
              <h4 className="text-2xl font-extrabold text-dark mt-4">Anass El Rhattas</h4>
              <p className="text-secondary font-semibold">Développeur Web Full Stack</p>
              <span className="inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-semibold">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                </span>
                Disponible pour un stage PFE
              </span>

              <div className="flex justify-center gap-3 mt-6">
                <a href="https://github.com/AnassElRhattas" target="_blank" rel="noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-dark hover:text-white hover:-translate-y-1 transition-all">
                  <i className="fab fa-github text-lg" />
                </a>
                <a href="https://www.linkedin.com/in/anass-el-rhattas-419696307/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#0077b5] hover:text-white hover:-translate-y-1 transition-all">
                  <i className="fab fa-linkedin text-lg" />
                </a>
                <a href="mailto:anasselrhattas7@gmail.com" aria-label="E-mail" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-secondary hover:text-white hover:-translate-y-1 transition-all">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Texte + informations */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-3"
        >
          <h4 className="text-2xl md:text-3xl font-bold text-dark leading-snug mb-5">
            Je construis des applications web complètes, <span className="text-gradient-animated">de la base de données à l'interface</span>.
          </h4>
          <p className="text-lg text-gray-600 leading-relaxed mb-5">
            Étudiant en Master 2 Ingénierie Logicielle à Agadir, je développe avec <strong className="text-dark font-semibold">Laravel, React, Next.js et Spring Boot</strong>. Mes projets couvrent la gestion d'entreprise (ERP, clubs, employés), le e-commerce, l'e-learning et des applications augmentées par l'IA — dont plusieurs utilisés par de vrais clients.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Ce qui me motive : transformer un besoin métier flou en un produit concret, fiable et agréable à utiliser — puis le déployer et le faire évoluer.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {infos.map((info) => {
              const Icon = info.icon;
              return (
                <div key={info.label} className="flex items-start gap-3 bg-white rounded-2xl border border-gray-100 px-5 py-4 shadow-sm hover:border-secondary/40 hover:shadow-md transition-all">
                  <span className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-secondary" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold tracking-widest uppercase text-gray-400">{info.label}</span>
                    <span className="block font-semibold text-dark leading-snug mt-0.5">{info.value}</span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {strengths.map((strength, index) => {
              const Icon = strength.icon;
              return (
                <motion.div
                  key={strength.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.12 }}
                  className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-secondary/10 hover:border-secondary/40 group"
                >
                  <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-secondary/15 to-emerald-100 flex items-center justify-center mb-3 transition-all duration-300 group-hover:from-secondary group-hover:to-emerald-400">
                    <Icon className="w-5 h-5 text-secondary transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <h5 className="font-bold text-dark mb-1.5">{strength.title}</h5>
                  <p className="text-sm text-gray-500 leading-relaxed">{strength.text}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Chiffres animés */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 relative">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white px-6 py-7 rounded-3xl shadow-sm border border-gray-100 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/10 hover:border-secondary/40 cursor-default"
          >
            <div className="text-secondary font-extrabold text-4xl mb-1">
              <Counter value={stat.value} prefix={stat.prefix} />
            </div>
            <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default About;
