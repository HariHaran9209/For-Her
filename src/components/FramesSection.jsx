import { motion, useReducedMotion } from 'framer-motion';
import { GreasePencilLoop } from './PaperArtifacts';
import './FramesSection.css';

const SLOW_EASE = [0.22, 1, 0.36, 1];

// Asymmetric editorial placement pattern so the strip feels hand-arranged
const PLACEMENT_PATTERN = ['left', 'right', 'center', 'left', 'right', 'left'];

function TapeCorners({ tape }) {
  if (!tape || tape === 'none') return null;

  return (
    <>
      {(tape === 'top-left' || tape === 'both') && (
        <span className="masking-tape masking-tape--top-left" aria-hidden="true" />
      )}
      {(tape === 'top-right' || tape === 'both') && (
        <span className="masking-tape masking-tape--top-right" aria-hidden="true" />
      )}
    </>
  );
}

export function FramesSection({ data }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="frames-section page-shell"
      id="frames"
      aria-labelledby="frames-heading"
    >
      <div className="frames-section__header">
        <p className="eyebrow">{data.eyebrow}</p>
        <h2 className="section-heading" id="frames-heading">
          {data.heading}
        </h2>
        {data.introNote && (
          <p className="frames-section__intro-note">{data.introNote}</p>
        )}
      </div>

      <div className="film-strip">
        {data.frames.map((frame, index) => {
          const placement = PLACEMENT_PATTERN[index % PLACEMENT_PATTERN.length];
          const aspect = frame.aspect || 'landscape';
          const targetTilt = typeof frame.tilt === 'number' ? frame.tilt : 0;
          const initialTilt = targetTilt + (index % 2 === 0 ? -0.9 : 0.9);

          return (
            <div
              key={frame.id || frame.frameNumber}
              className={`frame-entry frame-entry--${placement}`}
            >
              <motion.figure
                className={`film-frame film-frame--${aspect}`}
                style={{ rotate: targetTilt }}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 22, rotate: initialTilt }
                }
                whileInView={{ opacity: 1, y: 0, rotate: targetTilt }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.85, ease: SLOW_EASE }}
              >
                <TapeCorners tape={frame.tape} />

                <div className="film-frame__rebate" aria-hidden="true">
                  <span className="film-frame__stock">35MM  ·  SAFETY FILM</span>
                  <span className="film-frame__number-wrap">
                    <span className="film-frame__number">{frame.frameNumber}</span>
                    {frame.greaseMark && (
                      <GreasePencilLoop className="film-frame__grease-loop" />
                    )}
                  </span>
                </div>

                <div className={`film-frame__aperture film-frame__aperture--${aspect}`}>
                  <img
                    className="film-frame__img"
                    src={frame.imageSrc}
                    alt={frame.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <figcaption className="film-frame__meta">
                  <time className="film-frame__date">{frame.date}</time>
                  <p className="film-frame__caption">{frame.caption}</p>
                </figcaption>
              </motion.figure>

              {frame.marginNote && (
                <motion.aside
                  className="frame-entry__margin-note"
                  aria-label="Handwritten note"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, delay: 0.15, ease: SLOW_EASE }}
                >
                  {frame.marginNote}
                </motion.aside>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
