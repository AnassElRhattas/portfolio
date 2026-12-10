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
            {subtitle && (
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-xs font-bold tracking-widest text-secondary uppercase mb-4">
                {subtitle}
              </span>
            )}
            {title && <h3 className="text-3xl md:text-4xl font-bold">{title}</h3>}
            <div className="flex items-center justify-center gap-2 mt-5">
              <span className="w-10 h-1 rounded-full bg-gradient-to-r from-transparent to-secondary"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
              <span className="w-10 h-1 rounded-full bg-gradient-to-l from-transparent to-secondary"></span>
            </div>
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
