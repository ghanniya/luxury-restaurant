# Image Setup

All restaurant image URLs are defined in `src/config/images.ts`. To replace one image, update its filename in `RESTAURANT_IMAGES` and place that file under `public/assets/maison-verre/`.

To move the entire image set to another public folder or CDN, set `VITE_IMAGE_BASE_PATH` in `.env.local` (see `.env.example`). For example:

```env
VITE_IMAGE_BASE_PATH=/assets/restaurant-photos
```

Restart the Vite server after changing the environment variable. The image entries in the config can also point to a complete URL when an individual image is hosted elsewhere.

## Scroll Animation Frames

The scroll animation reads numbered frame images from the folder configured by `VITE_SCROLL_SEQUENCE_PATH`. To use another sequence, put its frames in a folder under `public/frames/` (for example `public/frames/my-sequence/`) and set these values in `.env.local`:

```env
VITE_SCROLL_SEQUENCE_PATH=/frames/my-sequence
VITE_SCROLL_SEQUENCE_TOTAL_FRAMES=240
VITE_SCROLL_SEQUENCE_START_FRAME=0
VITE_SCROLL_SEQUENCE_PAD_LENGTH=4
VITE_SCROLL_SEQUENCE_FILE_EXTENSION=.jpg
```

The example assumes filenames from `0000.jpg` through `0239.jpg`. Match the frame count, starting number, zero-padding, and extension to the files in the chosen folder. Restart Vite after changing `.env.local`. The original sequence remains available at `/frames/VideoProject4-ezgif-split/` when no override is set.
