import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

/**
 * Serves ./frames in dev and copies both ./frames and ./src/assets into ./dist
 * on production builds so root-relative frame/image URLs resolve everywhere.
 */
function staticMediaPlugin(): Plugin {
  return {
    name: 'serve-and-copy-media',
    configureServer(server) {
      const framesDir = path.resolve(__dirname, 'frames');
      server.middlewares.use('/frames', (req, res, next) => {
        const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
        const safeRel = reqPath.replace(/^\/+/, '');
        const filePath = path.resolve(framesDir, safeRel);

        if (!filePath.startsWith(framesDir)) {
          res.statusCode = 403;
          res.end('Forbidden');
          return;
        }

        fs.stat(filePath, (statErr, stats) => {
          if (statErr || !stats.isFile()) {
            next();
            return;
          }
          const ext = path.extname(filePath).toLowerCase();
          if (ext === '.jpg' || ext === '.jpeg') {
            res.setHeader('Content-Type', 'image/jpeg');
            res.setHeader('Cache-Control', 'public, max-age=3600');
          }
          fs.createReadStream(filePath).pipe(res);
        });
      });
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;

      const copyPair = (srcRelative: string, destRelative: string) => {
        const src = path.resolve(__dirname, srcRelative);
        const dest = path.resolve(distDir, destRelative);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, {recursive: true, force: true});
        }
      };

      copyPair('src/assets', 'src/assets');
      copyPair('frames', 'frames');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticMediaPlugin()],
  server: {
    watch: {
      ignored: [
        '**/node_modules/**',
        '**/.git/**',
        '**/src/assets/images/**',
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
