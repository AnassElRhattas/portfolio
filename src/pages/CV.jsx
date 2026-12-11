import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Expand } from 'lucide-react';
import Footer from '../components/Footer';

const CV_URL = '/assets/cv-anass-el-rhattas.pdf';

const CV = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white text-dark antialiased min-h-screen flex flex-col">
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
          <Link to="/" className="group inline-flex items-center gap-2 font-mono text-sm tracking-wide hover:text-secondary transition-colors">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Retour au portfolio
          </Link>
          <span className="text-xl font-bold tracking-tighter">EL RHATTAS<span className="text-secondary">.</span></span>
        </div>
      </nav>

      <main className="flex-grow pt-[72px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <div className="border-t-2 border-dark pt-4 flex items-baseline justify-between font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
              <span>Annexe — Curriculum vitæ</span>
              <span className="hidden sm:inline">Document officiel</span>
              <span>Édition 2026</span>
            </div>

            <div className="mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div>
                <h1 className="text-5xl sm:text-7xl font-extrabold leading-[1.0] tracking-tight">
                  Mon <span className="font-serif italic font-medium text-secondary">CV.</span>
                </h1>
                <p className="mt-6 text-lg sm:text-xl leading-relaxed text-gray-600 max-w-2xl">
                  Le document officiel, tel que je l’envoie aux recruteurs.
                  Lisez-le ici, téléchargez-le, ou ouvrez-le en plein écran.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 shrink-0">
                <a
                  href={CV_URL}
                  download="CV-Anass-El-Rhattas.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3.5 font-bold bg-secondary text-white hover:bg-emerald-600 shadow-lg shadow-secondary/30 transition transform hover:-translate-y-0.5"
                >
                  <Download className="w-5 h-5" /> Télécharger le PDF
                </a>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 font-bold border-2 border-dark text-dark hover:bg-dark hover:text-white transition transform hover:-translate-y-0.5"
                >
                  <Expand className="w-5 h-5" /> Plein écran
                </a>
              </div>
            </div>
          </motion.div>

          {/* Le vrai CV, intégré dans la page */}
          <motion.figure
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="mt-14"
          >
            <div className="relative">
              <div className="absolute inset-0 translate-x-3 translate-y-3 border border-secondary/40 pointer-events-none" aria-hidden="true"></div>
              <div className="relative border border-gray-300 bg-gray-50">
                <iframe
                  src={`${CV_URL}#view=FitH`}
                  title="CV d’Anass El Rhattas (PDF)"
                  className="w-full h-[75vh] lg:h-[110vh] block"
                />
              </div>
            </div>
            <figcaption className="mt-4 flex flex-col sm:flex-row items-baseline justify-between gap-2 border-b border-gray-300 pb-4">
              <span className="text-base text-gray-600">
                Anass El Rhattas — Développeur Web Full Stack, Master 2 Ingénierie Logicielle.
              </span>
              <a
                href={CV_URL}
                download="CV-Anass-El-Rhattas.pdf"
                className="font-mono text-sm tracking-wide underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors shrink-0"
              >
                CV-Anass-El-Rhattas.pdf
              </a>
            </figcaption>
          </motion.figure>

          <p className="mt-10 text-center font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gray-500">
            Stage PFE dès janvier 2027 —{' '}
            <a href="mailto:anasselrhattas7@gmail.com" className="text-dark underline decoration-secondary decoration-2 underline-offset-8 hover:text-secondary transition-colors normal-case tracking-normal text-sm font-bold">
              anasselrhattas7@gmail.com
            </a>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CV;
