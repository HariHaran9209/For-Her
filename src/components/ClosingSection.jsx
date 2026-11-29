import { motion, useReducedMotion } from 'framer-motion';
import './ClosingSection.css';

const SLOW_EASE = [0.22, 1, 0.36, 1];

export function ClosingSection({ data }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="closing page-shell">
      <motion.p
        className="closing__line"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, ease: SLOW_EASE }}
      >
        {data.line}
      </motion.p>

      <div className="closing__footer-row">
        <p className="closing__colophon">{data.colophon}</p>
        <a className="closing__top-link" href="#top">
          {data.backToTopLabel}
        </a>
      </div>
    </footer>
  );
}
