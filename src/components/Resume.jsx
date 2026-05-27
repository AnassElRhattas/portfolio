import Section from './Section';
import { Briefcase, GraduationCap, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const Resume = () => {
  return (
    <Section id="resume" className="bg-light relative" title="Mon Expérience & Formation" subtitle="Parcours">
      <div className="max-w-4xl mx-auto">
        <div className="relative border-l-2 border-secondary/30 ml-3 md:ml-6 space-y-12">
          
          {/* Experience 1 */}
          <div className="relative pl-8 md:pl-12">
            <div className="absolute -left-[21px] md:-left-[24px] top-1 bg-white border-4 border-secondary w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-secondary shadow-md">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-full bg-secondary"></div>
              <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-sm font-semibold rounded-full mb-3">Avril 2024 - Juin 2024</span>
              <h4 className="text-xl font-bold text-dark">Stage Développement Mobile (Flutter)</h4>
              <h5 className="text-gray-500 font-medium mb-4">OCP (Office Chérifien des Phosphates) - Jorf Lasfar</h5>
              <p className="text-gray-600 leading-relaxed mb-4">
                Conception et développement d'une application mobile pour la gestion des équipements de la laverie MEA.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex items-start"><span className="text-secondary mr-2">•</span> Intégration d'un système de scan QR code pour l'identification du matériel.</li>
                <li className="flex items-start"><span className="text-secondary mr-2">•</span> Mise en place d'une base de données locale (offline-first).</li>
                <li className="flex items-start"><span className="text-secondary mr-2">•</span> Authentification sécurisée et synchronisation des données.</li>
              </ul>
            </div>
          </div>

          {/* Education 1 */}
          <div className="relative pl-8 md:pl-12">
            <div className="absolute -left-[21px] md:-left-[24px] top-1 bg-white border-4 border-emerald-400 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-emerald-400 shadow-md">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-full bg-emerald-400"></div>
              <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-600 text-sm font-semibold rounded-full mb-3">2022 - 2024</span>
              <h4 className="text-xl font-bold text-dark">Diplôme Universitaire de Technologie (DUT)</h4>
              <h5 className="text-gray-500 font-medium mb-4">EST (École Supérieure de Technologie) - Sidi Bennour</h5>
              <p className="text-gray-600 leading-relaxed">
                Spécialisation en Génie Informatique (GI). Apprentissage approfondi des structures de données, du développement web (Front-end & Back-end), et de la conception de bases de données.
              </p>
            </div>
          </div>

          {/* Experience 2 */}
          <div className="relative pl-8 md:pl-12">
            <div className="absolute -left-[21px] md:-left-[24px] top-1 bg-white border-4 border-secondary w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-secondary shadow-md">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-full bg-secondary"></div>
              <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-sm font-semibold rounded-full mb-3">Août 2023 - Septembre 2023</span>
              <h4 className="text-xl font-bold text-dark">Stage d'Observation Informatique</h4>
              <h5 className="text-gray-500 font-medium mb-4">ONE (Office National de l'Électricité) - Sidi Bennour</h5>
              <p className="text-gray-600 leading-relaxed mb-4">
                Immersion dans le département informatique de l'ONE pour comprendre l'infrastructure réseau et la maintenance des systèmes.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex items-start"><span className="text-secondary mr-2">•</span> Assistance au diagnostic de pannes matérielles.</li>
                <li className="flex items-start"><span className="text-secondary mr-2">•</span> Découverte de la gestion des bases de données clients internes.</li>
              </ul>
            </div>
          </div>

          {/* Education 2 */}
          <div className="relative pl-8 md:pl-12">
            <div className="absolute -left-[21px] md:-left-[24px] top-1 bg-white border-4 border-emerald-400 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-emerald-400 shadow-md">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-full bg-emerald-400"></div>
              <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-600 text-sm font-semibold rounded-full mb-3">2021 - 2022</span>
              <h4 className="text-xl font-bold text-dark">Baccalauréat Sciences Physiques</h4>
              <h5 className="text-gray-500 font-medium mb-4">Lycée Sidi Bennour</h5>
              <p className="text-gray-600 leading-relaxed">
                Obtention du baccalauréat avec mention. Bases solides en mathématiques, logique et résolution de problèmes.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <Link to="/cv" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full bg-white text-secondary border-2 border-secondary hover:bg-secondary hover:text-white transition transform hover:-translate-y-1 shadow-lg shadow-secondary/20">
            Voir mon CV complet (Format ATS) <Download className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </Section>
  );
};

export default Resume;
