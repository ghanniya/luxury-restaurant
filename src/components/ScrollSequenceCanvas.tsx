import {useEffect, useRef, useState} from 'react';
import {SEQUENCE_CONFIG, type SequenceConfig} from '../config/sequenceConfig';

interface ScrollSequenceCanvasProps {
  config?: SequenceConfig;
}

function buildFrameUrl(config: SequenceConfig, index: number): string {
  const baseDir = config.folderPath.replace(/\/+$/, '');
  const fileNumber = String(config.startFrame + index).padStart(
    config.padLength,
    '0',
  );
  return `${baseDir}/${fileNumber}${config.fileExtension}`;
}

function loadSingleFrame(
  url: string,
  cancelledRef: {current: boolean},
): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (cancelledRef.current) {
      resolve(null);
      return;
    }

    const img = new Image();
    img.decoding = 'async';

    const finish = (result: HTMLImageElement | null) => {
      img.onload = null;
      img.onerror = null;
      resolve(result);
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(
          () => finish(img),
          () => finish(img),
        );
      } else {
        finish(img);
      }
    };

    img.onerror = () => {
      console.warn(`[ScrollSequence] Failed to load frame: ${url}`);
      finish(null);
    };

    img.src = url;
  });
}

function findNearestFrame(
  frames: (HTMLImageElement | null)[],
  index: number,
): HTMLImageElement | null {
  if (frames[index]) return frames[index];
  for (let offset = 1; offset < frames.length; offset += 1) {
    if (index - offset >= 0 && frames[index - offset]) {
      return frames[index - offset];
    }
    if (index + offset < frames.length && frames[index + offset]) {
      return frames[index + offset];
    }
  }
  return null;
}

/**
 * Full-viewport fixed HiDPI canvas background driven by page scroll progress.
 * Preloads & decodes every frame before unlocking scroll, then interpolates
 * smoothly via delta-time requestAnimationFrame lerp.
 */
export function ScrollSequenceCanvas({
  config = SEQUENCE_CONFIG,
}: ScrollSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Lock page scroll while initial sequence frames preload
  useEffect(() => {
    if (!isReady) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100dvh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, [isReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', {alpha: false});
    if (!ctx) return;

    const cancelledRef = {current: false};
    const frames: (HTMLImageElement | null)[] = new Array(
      config.totalFrames,
    ).fill(null);

    let cssWidth = 0;
    let cssHeight = 0;
    let dpr = window.devicePixelRatio || 1;
    let lastDrawnIndex = -1;
    let currentFrame = 0;
    let targetFrame = 0;
    let rafId: number | null = null;
    let lastTimestamp = 0;
    let unlocked = false;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    const syncCanvasSize = (): boolean => {
      const rect = canvas.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const nextDpr = window.devicePixelRatio || 1;
      const bufW = Math.round(nextW * nextDpr);
      const bufH = Math.round(nextH * nextDpr);

      if (canvas.width === bufW && canvas.height === bufH && dpr === nextDpr) {
        return false;
      }

      cssWidth = nextW;
      cssHeight = nextH;
      dpr = nextDpr;
      canvas.width = bufW;
      canvas.height = bufH;

      ctx.setTransform(nextDpr, 0, 0, nextDpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      return true;
    };

    const drawImage = (img: HTMLImageElement) => {
      if (!img.naturalWidth || !img.naturalHeight) return;
      syncCanvasSize();

      ctx.fillStyle = config.canvasBackground;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      const scaleFn = config.fitMode === 'contain' ? Math.min : Math.max;
      const scale = scaleFn(
        cssWidth / img.naturalWidth,
        cssHeight / img.naturalHeight,
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (cssWidth - drawW) * 0.5;
      const offsetY = (cssHeight - drawH) * 0.5;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const drawFrame = (index: number, force = false) => {
      const clamped = Math.max(
        0,
        Math.min(frames.length - 1, Math.round(index)),
      );
      if (!force && clamped === lastDrawnIndex) return;
      const img = findNearestFrame(frames, clamped);
      if (!img) return;
      drawImage(img);
      lastDrawnIndex = clamped;
    };

    const getDocumentScrollProgress = (): number => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return 0;
      const progress = window.scrollY / maxScroll;
      return Math.max(0, Math.min(1, progress));
    };

    const tick = (timestamp: number) => {
      if (cancelledRef.current) return;
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;

      const delta = targetFrame - currentFrame;
      if (Math.abs(delta) < 0.002) {
        currentFrame = targetFrame;
        drawFrame(currentFrame);
        rafId = null;
        return;
      }

      const alpha = 1 - Math.exp(-config.lerpSpeed * Math.max(dt, 0.001));
      currentFrame += delta * alpha;
      drawFrame(currentFrame);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      if (!unlocked) return;
      const maxIndex = Math.max(0, config.totalFrames - 1);
      targetFrame = getDocumentScrollProgress() * maxIndex;

      if (reducedMotionQuery.matches) {
        currentFrame = targetFrame;
        drawFrame(currentFrame);
        return;
      }

      if (rafId === null) {
        lastTimestamp = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      if (syncCanvasSize() && lastDrawnIndex >= 0) {
        drawFrame(lastDrawnIndex, true);
      }
      if (unlocked) {
        handleScroll();
      }
    };

    const canvasResizeObserver = new ResizeObserver(handleResize);
    canvasResizeObserver.observe(canvas);

    // Recalculate scroll mapping if filtering/expanding content changes document height
    const docResizeObserver = new ResizeObserver(() => {
      if (unlocked) handleScroll();
    });
    docResizeObserver.observe(document.documentElement);

    window.addEventListener('scroll', handleScroll, {passive: true});
    window.addEventListener('resize', handleResize, {passive: true});

    syncCanvasSize();

    const preloadSequence = async () => {
      const total = config.totalFrames;
      if (total <= 0) {
        unlocked = true;
        setIsReady(true);
        return;
      }

      const firstImg = await loadSingleFrame(
        buildFrameUrl(config, 0),
        cancelledRef,
      );
      if (cancelledRef.current) return;

      frames[0] = firstImg;
      if (firstImg) {
        drawImage(firstImg);
        lastDrawnIndex = 0;
      }

      let completed = 1;
      let nextIndex = 1;
      setLoadProgress(completed / total);

      const workerCount = Math.min(config.maxConcurrentLoads, total);
      const runWorker = async () => {
        while (nextIndex < total && !cancelledRef.current) {
          const idx = nextIndex++;
          const img = await loadSingleFrame(
            buildFrameUrl(config, idx),
            cancelledRef,
          );
          if (cancelledRef.current) return;
          frames[idx] = img;
          completed += 1;
          setLoadProgress(completed / total);
        }
      };

      await Promise.all(
        Array.from({length: Math.max(1, workerCount)}, () => runWorker()),
      );
      if (cancelledRef.current) return;

      unlocked = true;
      setIsReady(true);

      const maxIndex = Math.max(0, total - 1);
      targetFrame = getDocumentScrollProgress() * maxIndex;
      currentFrame = targetFrame;
      drawFrame(currentFrame, true);
    };

    preloadSequence();

    return () => {
      cancelledRef.current = true;
      canvasResizeObserver.disconnect();
      docResizeObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [config]);

  const percent = Math.round(Math.max(0, Math.min(1, loadProgress)) * 100);

  return (
    <>
      {/* Fixed full-bleed 16:9 HiDPI canvas background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#090807]"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
        {/* Subtle side-edge vignette keeps left/right text legible while center animation stays clear */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,8,7,0.52)_0%,rgba(9,8,7,0.12)_28%,transparent_50%,rgba(9,8,7,0.12)_72%,rgba(9,8,7,0.52)_100%)]" />
      </div>

      {/* Minimal loading veil shown until all frames are cached & decoded */}
      <div
        role="status"
        aria-live="polite"
        aria-hidden={isReady}
        className={`fixed inset-0 z-50 grid place-items-center bg-[#090807] px-6 transition-all duration-500 ${
          isReady
            ? 'pointer-events-none invisible opacity-0'
            : 'visible opacity-100'
        }`}
      >
        <div className="w-full max-w-xs text-center">
          <p className="font-display text-lg font-semibold tracking-[0.22em] text-stone-100">
            MAISON VERRE
          </p>
          <div className="mt-5 h-0.5 w-full overflow-hidden rounded-full bg-amber-200/15">
            <div
              className="h-full w-full origin-left bg-gradient-to-r from-[#d89e4c] to-[#E8D5B7] transition-transform duration-150 ease-linear"
              style={{transform: `scaleX(${loadProgress})`}}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-stone-400">
            <span>Preparing Experience</span>
            <span className="tabular-nums text-[#E8D5B7]">{percent}%</span>
          </div>
        </div>
      </div>
    </>
  );
}
