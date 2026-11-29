import { motion, useReducedMotion } from 'framer-motion';
import { RegistrationMark } from './PaperArtifacts';
import './Opening.css';

const SLOW_EASE = [0.22, 1, 0.36, 1];

export function Opening({ data }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="opening page-shell" id="top">
      <div className="opening__leader">
        <span className="opening__code">{data.contactSheetCode}</span>
        <RegistrationMark className="opening__reg-mark" />
      </div>

      <div className="opening__stage">
        <motion.div
          className="opening__frame-block"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: SLOW_EASE }}
        >
          <h1 className="opening__name">{data.name}</h1>
          <span className="opening__rust-rule" aria-hidden="true" />
          <p className="opening__subtitle">{data.subtitle}</p>
        </motion.div>
      </div>

      <motion.a
        href="#frames"
        className="opening__cue"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.9, ease: SLOW_EASE }}
      >
        <motion.span
          className="opening__cue-line"
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.45, 0.95, 0.45] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
          }
        />
        <span className="opening__cue-text">{data.scrollCue}</span>
      </motion.a>
    </header>
  );
}
