/**
 * Application Bootstrap
 * Coordinates preloading, minimal loading bar, HiDPI rendering, and unlocking
 * of smooth scroll-linked frame scrubbing once all frames are ready.
 */
(async function bootstrapCinemaSequence() {
  const { CONFIG, FramePreloader, CanvasRenderer, ScrollScrubber } =
    window.CinemaApp;

  const loaderEl = document.getElementById('sequence-loader');
  const loaderBarEl = document.getElementById('loader-bar');
  const runwayEl = document.getElementById('sequence-runway');
  const canvasEl = document.getElementById('sequence-canvas');

  if (!canvasEl || !runwayEl) {
    console.error('[CinemaApp] Missing required DOM elements.');
    return;
  }

  const renderer = new CanvasRenderer(canvasEl, CONFIG);
  const preloader = new FramePreloader(CONFIG);
  const scrubber = new ScrollScrubber(runwayEl, renderer, CONFIG);

  const updateLoaderUi = (ratio) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    const percent = Math.round(clamped * 100);
    if (loaderBarEl) {
      loaderBarEl.style.transform = `scaleX(${clamped})`;
    }
    if (loaderEl) {
      loaderEl.setAttribute('aria-valuenow', String(percent));
    }
  };

  try {
    const frames = await preloader.preloadAll({
      onFirstFrameReady: (img) => {
        renderer.drawImage(img);
      },
      onProgress: (_loaded, _total, ratio) => {
        updateLoaderUi(ratio);
      },
    });

    renderer.setFrames(frames);

    // Unlock scroll & activate scrubbing now that every frame is cached/decoded
    document.body.classList.remove('is-preloading');
    scrubber.enable();

    if (loaderEl) {
      loaderEl.classList.add('is-hidden');
      loaderEl.setAttribute('aria-hidden', 'true');
    }
  } catch (error) {
    console.error('[CinemaApp] Failed to initialize sequence:', error);
    document.body.classList.remove('is-preloading');
    loaderEl?.classList.add('is-hidden');
  }
})();
