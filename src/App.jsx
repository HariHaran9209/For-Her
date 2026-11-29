import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { siteContent } from './data/content';
import { GrainOverlay } from './components/GrainOverlay';
import { Opening } from './components/Opening';
import { FramesSection } from './components/FramesSection';
import { InsideJokesSection } from './components/InsideJokesSection';
import { LetterSection } from './components/LetterSection';
import { ClosingSection } from './components/ClosingSection';
import { TapePlayer } from './components/TapePlayer';

export default function App() {
  useEffect(() => {
    if (siteContent.meta?.pageTitle) {
      document.title = siteContent.meta.pageTitle;
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GrainOverlay />
      <div className="darkroom-vignette" aria-hidden="true" />

      <Opening data={siteContent.opening} />

      <main>
        <FramesSection data={siteContent.framesSection} />
        <InsideJokesSection data={siteContent.insideJokesSection} />
        <LetterSection data={siteContent.letterSection} />
      </main>

      <ClosingSection data={siteContent.closingSection} />

      {siteContent.music && <TapePlayer data={siteContent.music} />}
    </MotionConfig>
  );
}
