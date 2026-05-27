import { useEffect } from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const CV = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'CV - Anass El Rhattas';
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen font-sans text-gray-800 p-4 md:p-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-white p-8 md:p-12 shadow-lg"
      >
        {/* Header */}
        <header className="border-b-2 border-gray-800 pb-6 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 uppercase tracking-wider mb-2">Anass El Rhattas</h1>
          <h2 className="text-xl font-medium text-gray-600 mb-4">Développeur Full-Stack & Mobile</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
            <span className="flex items-center"><Mail className="w-4 h-4 mr-2" /> anasselrhattas7@gmail.com</span>
            <span className="flex items-center"><Phone className="w-4 h-4 mr-2" /> +212 639-011246</span>
            <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> El Jadida, Maroc</span>
            <span className="flex items-center"><i className="fab fa-linkedin w-4 h-4 mr-2" /> linkedin.com/in/anass-el-rhattas-419696307/</span>
            <span className="flex items-center"><i className="fab fa-github w-4 h-4 mr-2" /> github.com/AnassElRhattas</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Experience */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-2 mb-4 tracking-wider">Expérience Professionnelle</h3>
              
              <div className="mb-6">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-gray-800">Développeur Mobile (Stagiaire)</h4>
                  <span className="text-sm font-semibold text-gray-600">Avril 2024 - Juin 2024</span>
                </div>
                <div className="text-sm font-medium text-gray-700 mb-2">OCP (Office Chérifien des Phosphates) - Jorf Lasfar</div>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 ml-1">
                  <li>Développement d'une application mobile en Flutter pour la gestion des équipements de la laverie MEA.</li>
                  <li>Implémentation d'une architecture locale (offline-first) pour pallier les problèmes de connectivité.</li>
                  <li>Intégration du scan de QR Code pour faciliter l'identification du matériel.</li>
                  <li>Mise en place d'un système d'authentification et de synchronisation des données sécurisé.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-gray-800">Stage d'Observation en Informatique</h4>
                  <span className="text-sm font-semibold text-gray-600">Août 2023 - Sept. 2023</span>
                </div>
                <div className="text-sm font-medium text-gray-700 mb-2">ONE (Office National de l'Électricité) - Sidi Bennour</div>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 ml-1">
                  <li>Immersion dans le département informatique pour comprendre l'infrastructure réseau.</li>
                  <li>Assistance à la maintenance des systèmes et diagnostic des pannes matérielles.</li>
                  <li>Observation des méthodes de gestion de la base de données clients internes.</li>
                </ul>
              </div>
            </section>

            {/* Education */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-2 mb-4 tracking-wider">Formation</h3>
              
              <div className="mb-4">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-gray-800">Diplôme Universitaire de Technologie (DUT)</h4>
                  <span className="text-sm font-semibold text-gray-600">2022 - 2024</span>
                </div>
                <div className="text-sm font-medium text-gray-700">Filière Génie Informatique (GI)</div>
                <div className="text-sm text-gray-600">École Supérieure de Technologie (EST) - Sidi Bennour</div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-gray-800">Baccalauréat Sciences Physiques</h4>
                  <span className="text-sm font-semibold text-gray-600">2021 - 2022</span>
                </div>
                <div className="text-sm text-gray-600">Lycée Sidi Bennour (Mention Assez Bien)</div>
              </div>
            </section>
            
            {/* Projects */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-2 mb-4 tracking-wider">Projets Significatifs</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">AgriZeri (React.js, Laravel)</h4>
                  <p className="text-sm text-gray-600">Système complet de gestion agricole (stocks, facturation, suivi des paiements).</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">HamidStoreV2 (React, Firebase)</h4>
                  <p className="text-sm text-gray-600">Plateforme e-commerce Serverless avec encaissement POS tactile et redirection WhatsApp.</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">ChatApp (Django Channels, WebSockets)</h4>
                  <p className="text-sm text-gray-600">Application de messagerie instantanée en temps réel performante et moderne.</p>
                </div>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Skills */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-2 mb-4 tracking-wider">Compétences Techniques</h3>
              
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 text-sm mb-1">Développement Web</h4>
                <p className="text-sm text-gray-600">React.js, Laravel (PHP), Django (Python), HTML5/CSS3, Tailwind CSS, Bootstrap, Alpine.js</p>
              </div>
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 text-sm mb-1">Développement Mobile</h4>
                <p className="text-sm text-gray-600">Flutter, Dart</p>
              </div>
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 text-sm mb-1">Bases de Données</h4>
                <p className="text-sm text-gray-600">MySQL, PostgreSQL, Redis, Firebase</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 text-sm mb-1">Outils & Autres</h4>
                <p className="text-sm text-gray-600">Git/GitHub, Docker, WebSockets, API REST, Postman, Figma, Méthodes Agiles</p>
              </div>
            </section>

            {/* Languages */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-2 mb-4 tracking-wider">Langues</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li><span className="font-semibold text-gray-800">Arabe :</span> Maternelle</li>
                <li><span className="font-semibold text-gray-800">Français :</span> Courant</li>
                <li><span className="font-semibold text-gray-800">Anglais :</span> Technique / Intermédiaire</li>
              </ul>
            </section>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CV;
