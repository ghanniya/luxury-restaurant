/**
 * ============================================================================
 * SCROLL SEQUENCE CONFIGURATION
 * ============================================================================
 * >>> UPDATE THESE VALUES TO MATCH YOUR IMAGE SEQUENCE <<<
 *
 * 1. `folderPath`: URL path to your sequential .jpg frames folder.
 *    - Current workspace folder: '/frames/VideoProject4-ezgif-split/'
 *    - Example if placed directly in frames/: '/frames/'
 *
 * 2. `totalFrames`: Exact number of frames in the sequence.
 *    - Current workspace count: 369 (0000.jpg through 0368.jpg)
 *
 * 3. `startFrame`: Number of the first frame file.
 *    - Use 0 if your sequence starts at 0000.jpg (current files)
 *    - Use 1 if your sequence starts at 0001.jpg
 *
 * These values can also be overridden through VITE_SCROLL_SEQUENCE_* settings.
 * ============================================================================
 */
function readIntegerSetting(
  value: string | undefined,
  fallback: number,
  minimum: number,
): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= minimum ? parsed : fallback;
}

const DEFAULT_FOLDER_PATH = '/frames/VideoProject4-ezgif-split/';
const configuredFolderPath =
  (import.meta.env.VITE_SCROLL_SEQUENCE_PATH as string | undefined)?.trim();
const configuredExtension =
  (import.meta.env.VITE_SCROLL_SEQUENCE_FILE_EXTENSION as string | undefined)?.trim();

export interface SequenceConfig {
  folderPath: string;
  totalFrames: number;
  startFrame: number;
  padLength: number;
  fileExtension: string;
  canvasBackground: string;
  fitMode: 'cover' | 'contain';
  maxConcurrentLoads: number;
  lerpSpeed: number;
}

export const SEQUENCE_CONFIG: SequenceConfig = {
  folderPath: configuredFolderPath || DEFAULT_FOLDER_PATH,

  totalFrames: readIntegerSetting(
    import.meta.env.VITE_SCROLL_SEQUENCE_TOTAL_FRAMES as string | undefined,
    369,
    1,
  ),

  startFrame: readIntegerSetting(
    import.meta.env.VITE_SCROLL_SEQUENCE_START_FRAME as string | undefined,
    0,
    0,
  ),

  padLength: readIntegerSetting(
    import.meta.env.VITE_SCROLL_SEQUENCE_PAD_LENGTH as string | undefined,
    4,
    1,
  ),
  fileExtension: configuredExtension || '.jpg',

  // Dark warm-lit backdrop tone (#090807)
  canvasBackground: '#090807',

  // 'cover' fills 100% width and height edge-to-edge without stretching
  fitMode: 'cover',

  // Preloading concurrency (fast without saturating browser connections)
  maxConcurrentLoads: 10,

  // Delta-time lerp speed for silky, jitter-free 24-30+ FPS feel
  lerpSpeed: 7.5,
};
