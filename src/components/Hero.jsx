import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="w-full lg:w-3/5 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-6 border border-secondary/20"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
              </span>
              À la recherche d'un stage PFE — dès janvier 2027
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-dark"
            >
              Bonjour, je suis <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-emerald-400">Anass El Rhattas</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Je transforme vos idées en applications performantes. J'accompagne les entreprises dans leur digitalisation avec des solutions web et mobiles sur mesure.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a href="#projects" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full bg-secondary text-white hover:bg-opacity-90 shadow-lg shadow-secondary/30 transition transform hover:-translate-y-1">
                Voir mes projets <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full bg-white text-gray-700 border border-gray-200 hover:border-secondary hover:text-secondary shadow-sm transition transform hover:-translate-y-1">
                Démarrer un projet
              </a>
            </motion.div>
            
            {/* Social Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 flex justify-center lg:justify-start gap-6"
            >
              <a href="https://github.com/AnassElRhattas" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-dark hover:text-white transition">
                <i className="fab fa-github w-5 h-5 flex items-center justify-center text-xl" />
              </a>
              <a href="https://www.linkedin.com/in/anass-el-rhattas-419696307/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#0077b5] hover:text-white transition">
                <i className="fab fa-linkedin w-5 h-5 flex items-center justify-center text-xl" />
              </a>
              <a href="mailto:anasselrhattas7@gmail.com" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-secondary hover:text-white transition">
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full lg:w-2/5 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-secondary rounded-full transform translate-x-4 translate-y-4 opacity-20"></div>
              <img src="/assets/profile.jpeg" alt="Anass El Rhattas" className="relative z-10 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-full border-4 border-white shadow-2xl" />
              
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 top-1/4 bg-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 z-20"
              >
                <i className="fab fa-react text-[#61dafb] text-2xl"></i>
                <span className="font-semibold text-sm">React</span>
              </motion.div>
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, delay: 1, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-6 bottom-1/4 bg-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 z-20"
              >
                <i className="fab fa-laravel text-[#ff2d20] text-2xl"></i>
                <span className="font-semibold text-sm">Laravel</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
