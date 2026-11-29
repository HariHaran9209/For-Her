import { motion, useReducedMotion } from 'framer-motion';
import { CoffeeRingStain } from './PaperArtifacts';
import './InsideJokesSection.css';

const SLOW_EASE = [0.22, 1, 0.36, 1];

export function InsideJokesSection({ data }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="jokes-section page-shell"
      id="inside-jokes"
      aria-labelledby="jokes-heading"
    >
      <div className="jokes-section__header">
        <p className="eyebrow">{data.eyebrow}</p>
        <h2 className="section-heading" id="jokes-heading">
          {data.heading}
        </h2>
      </div>

      <div className="notes-scatter">
        {data.notes.map((note, index) => {
          const variant = note.variant || 'index-card';
          const tilt = typeof note.tilt === 'number' ? note.tilt : 0;

          return (
            <motion.article
              key={note.id || index}
              className={`note-artifact note-artifact--${variant}`}
              style={{ rotate: tilt }}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 18, rotate: tilt + (index % 2 === 0 ? -0.7 : 0.7) }
              }
              whileInView={{ opacity: 1, y: 0, rotate: tilt }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: SLOW_EASE }}
            >
              {variant === 'torn-note' && (
                <span className="masking-tape masking-tape--center" aria-hidden="true" />
              )}

              {note.hasCoffeeRing && (
                <CoffeeRingStain className="note-artifact__coffee-ring" />
              )}

              <p className="note-artifact__label">{note.label}</p>
              <p className="note-artifact__text">{note.text}</p>

              {note.handwrittenAside && (
                <p className="note-artifact__aside">{note.handwrittenAside}</p>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
