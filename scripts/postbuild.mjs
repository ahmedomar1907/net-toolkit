// surge serves a static folder: 200.html is what it returns for any route that
// is not a file, so the SPA keeps working on a deep link or a refresh.
import { copyFileSync, writeFileSync } from 'node:fs';
const OUT = process.env.OUT_DIR || 'dist';
copyFileSync(OUT + '/index.html', OUT + '/200.html');
console.log(OUT + '/200.html written');
// GitHub Pages answers unknown paths with 404.html, and skips files it thinks
// are Jekyll internals unless .nojekyll is there.
copyFileSync(OUT + '/index.html', OUT + '/404.html');
writeFileSync(OUT + '/.nojekyll', '');
console.log(OUT + '/404.html and ' + OUT + '/.nojekyll written');
