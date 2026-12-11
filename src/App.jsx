import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import CV from './pages/CV';
import Projects from './pages/Projects';
import BackToTop from './components/BackToTop';

function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });

  return (
    <Router>
      <div className="bg-primary text-dark antialiased relative overflow-x-hidden min-h-screen">
        {/* Barre de progression de lecture */}
        <motion.div
          style={{ scaleX: progress }}
          className="fixed top-0 left-0 right-0 h-1 origin-left z-[60] bg-gradient-to-r from-emerald-600 via-secondary to-emerald-400"
        />

        {/* Background Blobs */}
        <div className="blob w-96 h-96 top-[-10%] left-[-10%]"></div>
        <div className="blob w-96 h-96 top-[40%] right-[-10%]" style={{ animationDelay: '-3s' }}></div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projets" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/cv" element={<CV />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <BackToTop />
      </div>
    </Router>
  );
}

export default App;
