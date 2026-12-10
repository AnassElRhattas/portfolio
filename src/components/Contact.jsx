import { Mail, Send, MapPin, CalendarCheck } from 'lucide-react';
import Section from './Section';

const Contact = () => {
  return (
    <Section id="contact" className="bg-light relative overflow-hidden pb-12">
      {/* Footer Blob */}
      <div className="absolute w-[600px] h-[600px] bottom-[-20%] right-[-10%] opacity-10 bg-secondary rounded-full mix-blend-multiply filter blur-3xl pointer-events-none"></div>

      <div className="bg-white p-10 md:p-14 rounded-3xl shadow-xl border border-gray-100 text-center relative z-10">
        <div className="w-20 h-20 bg-gradient-to-br from-secondary to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-secondary/30">
          <Send className="w-8 h-8" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Travaillons ensemble</h2>
        <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
          Un stage PFE à me proposer, un projet à construire ou une question sur mes réalisations ? Écrivez-moi, je réponds rapidement.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 text-sm font-medium text-gray-600">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary">
            <CalendarCheck className="w-4 h-4" /> Disponible dès janvier 2027 — stage PFE 4 à 6 mois
          </span>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100">
            <MapPin className="w-4 h-4 text-secondary" /> Agadir — mobilité Casablanca
          </span>
        </div>

        <a href="mailto:anasselrhattas7@gmail.com" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full bg-secondary text-white hover:bg-emerald-600 shadow-lg shadow-secondary/30 transition transform hover:-translate-y-1 mb-4">
          <Mail className="w-5 h-5 mr-2" /> anasselrhattas7@gmail.com
        </a>

        <div className="pt-8 mt-4 border-t border-gray-100 flex flex-col md:flex-row items-center justify-center gap-6">
          <a href="https://github.com/AnassElRhattas" target="_blank" rel="noreferrer" className="flex items-center text-gray-500 hover:text-dark font-medium transition">
            <i className="fab fa-github w-5 h-5 mr-2 text-xl" /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/anass-el-rhattas-419696307/" target="_blank" rel="noreferrer" className="flex items-center text-gray-500 hover:text-[#0077b5] font-medium transition">
            <i className="fab fa-linkedin w-5 h-5 mr-2 text-xl" /> LinkedIn
          </a>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
