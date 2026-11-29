import { motion, useReducedMotion } from 'framer-motion';
import { CoffeeRingStain } from './PaperArtifacts';
import './LetterSection.css';

const SLOW_EASE = [0.22, 1, 0.36, 1];

function TornPaperEdge({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 18"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 18 L0 9 L48 12 L112 6 L186 11 L254 5 L322 10 L398 4 L472 11 L545 6 L618 12 L696 5 L772 10 L848 6 L925 11 L1004 5 L1080 11 L1145 7 L1200 10 L1200 18 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LetterSection({ data }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="letter-band"
      id="letter"
      aria-labelledby="letter-heading"
    >
      <TornPaperEdge className="letter-band__edge" />

      <div className="letter-sheet">
        <CoffeeRingStain className="letter-sheet__stain" />

        <motion.article
          className="letter-article"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.9, ease: SLOW_EASE }}
        >
          <header className="letter-article__top">
            <p className="eyebrow eyebrow--on-paper">{data.eyebrow}</p>
            <p className="letter-article__date">{data.dateLocation}</p>
          </header>

          <h2 className="letter-article__salutation" id="letter-heading">
            {data.salutation}
          </h2>

          <div className="letter-article__body">
            {data.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'letter-article__paragraph letter-article__paragraph--dropcap'
                    : 'letter-article__paragraph'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="letter-article__closing">
            <p className="letter-article__signoff">{data.signOff}</p>
            <p className="letter-article__signature">{data.signature}</p>
          </div>

          {data.postscript && (
            <p className="letter-article__ps">{data.postscript}</p>
          )}
        </motion.article>
      </div>

      <TornPaperEdge className="letter-band__edge letter-band__edge--bottom" />
    </section>
  );
}
