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
 * ============================================================================
 */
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
  // >>> UPDATE FOLDER PATH HERE <<<
  folderPath: '/frames/VideoProject4-ezgif-split/',

  // >>> UPDATE TOTAL FRAME COUNT HERE <<<
  totalFrames: 369,

  // >>> UPDATE STARTING FRAME INDEX (0 for 0000.jpg, 1 for 0001.jpg) <<<
  startFrame: 0,

  // Filename formatting: padLength 4 + '.jpg' -> 0000.jpg ... 0368.jpg
  padLength: 4,
  fileExtension: '.jpg',

  // Dark warm-lit backdrop tone (#090807)
  canvasBackground: '#090807',

  // 'cover' fills 100% width and height edge-to-edge without stretching
  fitMode: 'cover',

  // Preloading concurrency (fast without saturating browser connections)
  maxConcurrentLoads: 10,

  // Delta-time lerp speed for silky, jitter-free 24-30+ FPS feel
  lerpSpeed: 7.5,
};
