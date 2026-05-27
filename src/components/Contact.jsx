import { Mail, Send } from 'lucide-react';
import Section from './Section';

const Contact = () => {
  return (
    <Section id="contact" className="bg-light relative overflow-hidden pb-12">
      {/* Footer Blob */}
      <div className="absolute w-[600px] h-[600px] bottom-[-20%] right-[-10%] opacity-10 bg-secondary rounded-full mix-blend-multiply filter blur-3xl pointer-events-none"></div>
      
      <div className="bg-white p-10 md:p-14 rounded-3xl shadow-xl border border-gray-100 text-center relative z-10">
        <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-secondary">
          <Send className="w-8 h-8" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à collaborer ?</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Je suis actuellement ouvert à de nouvelles opportunités. Que vous ayez une question, un projet en tête, ou que vous souhaitiez simplement dire bonjour, je ferai de mon mieux pour vous répondre !
        </p>
        <a href="mailto:anasselrhattas7@gmail.com" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full bg-secondary text-white hover:bg-opacity-90 shadow-lg shadow-secondary/30 transition transform hover:-translate-y-1 mb-8">
          Dites Bonjour <span className="ml-2">👋</span>
        </a>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-center gap-6">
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
