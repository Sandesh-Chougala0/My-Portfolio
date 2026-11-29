import { useCallback, useEffect, useState } from 'react';
import { Pickaxe } from 'lucide-react';
import CreeperMark from './CreeperMark';
import './SplashScreen.css';

const TOTAL_BLOCKS = 16;

const LOADING_STAGES = [
  { until: 18, label: 'Generating terrain...' },
  { until: 40, label: 'Placing grass blocks...' },
  { until: 62, label: 'Filling inventory...' },
  { until: 84, label: 'Building projects...' },
  { until: 100, label: 'Spawning player...' },
];

const SplashScreen = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  // Keep the page still while the world loads.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (exiting) return undefined;

    let frame;
    const startedAt = performance.now();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 350 : 1500;

    const tick = (now) => {
      const next = Math.min(100, ((now - startedAt) / duration) * 100);
      setProgress(next);

      if (next < 100) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setExiting(true);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [exiting]);

  useEffect(() => {
    if (!exiting) return undefined;

    const timer = window.setTimeout(onFinish, 280);
    return () => window.clearTimeout(timer);
  }, [exiting, onFinish]);

  const skip = useCallback(() => {
    if (exiting) return;
    setProgress(100);
    setExiting(true);
  }, [exiting]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (['Enter', ' ', 'Escape'].includes(event.key)) {
        event.preventDefault();
        skip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [skip]);

  const stage = LOADING_STAGES.find((item) => progress < item.until)?.label ?? 'World loaded!';
  const filledBlocks = Math.round((progress / 100) * TOTAL_BLOCKS);

  return (
    <div
      className={`splash ${exiting ? 'splash--exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Loading portfolio"
      onClick={skip}
    >
      <div className="splash-scene" aria-hidden="true">
        <div className="splash-sun" />
        <div className="splash-cloud splash-cloud--one" />
        <div className="splash-cloud splash-cloud--two" />
        <div className="splash-hill splash-hill--back" />
        <div className="splash-hill splash-hill--front" />
        <div className="splash-ground" />
      </div>

      <div className="splash-content">
        <div className="splash-creeper">
          <CreeperMark />
        </div>

        <h1 className="splash-title">
          <span className="splash-title-line">Welcome to</span>
          <span className="splash-title-line">My Portfolio</span>
        </h1>

        <p className="splash-subtitle">WORLD: My_PORTFOLIO &middot; v1.0</p>

        <div className="splash-loader">
          <div className="splash-loader-header">
            <span>{stage}</span>
            <span>{Math.floor(progress)}%</span>
          </div>
          <div
            className="splash-mining"
            role="progressbar"
            aria-label="Loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.floor(progress)}
          >
            <div className="splash-blocks" aria-hidden="true">
              {Array.from({ length: TOTAL_BLOCKS }, (_, index) => (
                <span
                  key={index}
                  className={`splash-block splash-block--${index < 8 ? 'dirt' : index < 14 ? 'grass' : 'diamond'} ${index < filledBlocks ? 'is-filled' : ''}`}
                />
              ))}
            </div>
            <Pickaxe
              size={20}
              className="splash-pickaxe"
              aria-hidden="true"
              style={{ left: `calc(6% + ${progress * 0.88}%)` }}
            />
          </div>
          <p className="splash-chunk-info">
            CHUNK {String(filledBlocks).padStart(2, '0')}/{TOTAL_BLOCKS} &middot; BIOME: PORTFOLIO
          </p>
        </div>

        <button type="button" className="splash-skip" onClick={skip}>
          CLICK OR PRESS SPACE TO SKIP
        </button>
      </div>
    </div>
  );
};

export default SplashScreen;
