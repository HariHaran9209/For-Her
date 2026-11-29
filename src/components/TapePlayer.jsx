import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './TapePlayer.css';

const SLOW_EASE = [0.22, 1, 0.36, 1];

function formatClock(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function PlayIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" fill="none" aria-hidden="true">
      <path d="M1.5 1.5L10.5 7L1.5 12.5V1.5Z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" fill="none" aria-hidden="true">
      <rect x="2" y="1.5" width="2.6" height="11" fill="currentColor" />
      <rect x="7.4" y="1.5" width="2.6" height="11" fill="currentColor" />
    </svg>
  );
}

export function TapePlayer({ data }) {
  const prefersReducedMotion = useReducedMotion();
  const audioRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const lineRefs = useRef([]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const lyrics = data?.lyrics || [];
  const audioSrc = data?.audioSrc ? encodeURI(data.audioSrc) : '';

  // Find the active lyric index based on currentTime
  const activeIndex = useMemo(() => {
    let idx = -1;
    for (let i = 0; i < lyrics.length; i += 1) {
      if (currentTime >= lyrics[i].time) {
        idx = i;
      } else {
        break;
      }
    }
    return idx;
  }, [currentTime, lyrics]);

  // Keep the active lyric line centered inside the expanded lyric sheet
  useEffect(() => {
    if (!isExpanded || activeIndex < 0) return;
    const container = scrollContainerRef.current;
    const activeEl = lineRefs.current[activeIndex];
    if (!container || !activeEl) return;

    const targetTop =
      activeEl.offsetTop - container.clientHeight / 2 + activeEl.offsetHeight / 2;

    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [activeIndex, isExpanded, prefersReducedMotion]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        // Browser blocked playback; state stays paused
      }
    } else {
      audio.pause();
    }
  };

  const handleSeek = (event) => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextTime = Number(event.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const jumpToLine = async (time) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        // Ignore playback rejection
      }
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  // Compact preview text before vocals start / after song fades
  let previewText = data.introLabel || 'press play to listen';
  let previewMuted = true;
  if (activeIndex >= 0 && lyrics[activeIndex]) {
    if (currentTime > 226) {
      previewText = data.outroLabel || lyrics[activeIndex].text;
      previewMuted = true;
    } else {
      previewText = lyrics[activeIndex].text;
      previewMuted = false;
    }
  } else if (!isPlaying && currentTime === 0) {
    previewText = lyrics[0]?.text || data.introLabel;
    previewMuted = true;
  }

  return (
    <aside className="tape-dock" aria-label="Music player and synced lyrics">
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="tape-sleeve">
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              className="tape-sheet"
              initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: SLOW_EASE }}
            >
              <div className="tape-sheet__header">
                <span className="tape-sheet__eyebrow">LYRICS  ·  {data.title}</span>
                <span className="tape-sheet__hint">tap any line</span>
              </div>

              <div
                ref={scrollContainerRef}
                className="tape-sheet__scroll"
                role="region"
                aria-label="Full song lyrics"
              >
                {lyrics.map((line, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={`${index}-${line.time}`}
                      ref={(el) => {
                        lineRefs.current[index] = el;
                      }}
                      type="button"
                      onClick={() => jumpToLine(line.time)}
                      className={
                        isActive
                          ? 'tape-sheet__line tape-sheet__line--active'
                          : 'tape-sheet__line'
                      }
                      aria-current={isActive ? 'true' : undefined}
                    >
                      {line.text}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="tape-box">
          <div className="tape-box__top">
            <button
              type="button"
              className="tape-box__play-btn"
              onClick={togglePlayback}
              aria-label={isPlaying ? `Pause ${data.title}` : `Play ${data.title}`}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>

            <div className="tape-box__meta">
              <div className="tape-box__label-row">
                <span className="tape-box__label">{data.label}</span>
                <span className="tape-box__time">
                  {formatClock(currentTime)} / {formatClock(duration)}
                </span>
              </div>
              <p className="tape-box__title">{data.title}</p>
            </div>

            <button
              type="button"
              className="tape-box__expand-btn"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-label={isExpanded ? 'Collapse full lyrics' : 'Expand full lyrics'}
            >
              {isExpanded ? 'Close -' : 'Lyrics +'}
            </button>
          </div>

          <input
            type="range"
            className="tape-box__scrubber"
            min={0}
            max={duration || 240}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Seek audio position"
            style={{ '--progress': `${progressPercent}%` }}
          />

          <button
            type="button"
            className="tape-box__lyric-trigger"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Hide full lyrics' : 'Show full lyrics'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={previewText}
                className={
                  previewMuted
                    ? 'tape-box__lyric-text tape-box__lyric-text--muted'
                    : 'tape-box__lyric-text'
                }
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.3, ease: SLOW_EASE }}
              >
                {previewText}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </aside>
  );
}
