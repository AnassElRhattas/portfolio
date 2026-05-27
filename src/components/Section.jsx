import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Section = ({ id, children, className = '', title, subtitle }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id={id} className={`py-24 relative ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            {subtitle && <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-2">{subtitle}</h2>}
            {title && <h3 className="text-3xl md:text-4xl font-bold">{title}</h3>}
            <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
          </motion.div>
        )}
        
        <motion.div
          ref={!title && !subtitle ? ref : null}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default Section;
