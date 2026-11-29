import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import './GrainOverlay.css';

/**
 * Analog film & paper grain overlay.
 * Shifts gently with vertical scroll to mimic moving light over textured paper.
 */
export function GrainOverlay() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);

  return (
    <motion.div
      className="grain-layer"
      aria-hidden="true"
      style={prefersReducedMotion ? undefined : { y }}
    />
  );
}
