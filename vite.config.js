import { defineConfig } from 'vite';
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const pkg = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
const version = `v${pkg.version}`;

// Regla del profesor: una versión publicada no se toca. Si la carpeta de esta versión ya está
// subida al repositorio, el build se para en lugar de vaciarla y reescribirla (lo que rompió la v0.4.7).
function comprobarVersionNoPublicada() {
  let publicada = '';
  try {
    publicada = execSync(`git ls-files -- ${version}`, { encoding: 'utf8' }).trim();
  } catch {
    return; // fuera de un repositorio git no se puede comprobar
  }
  if (publicada) {
    throw new Error(
      `La versión ${version} ya está publicada y no se puede modificar. ` +
        'Sube la versión en package.json (y en el export de src/main.js) antes de construir.'
    );
  }
}

export default defineConfig(({ command }) => {
  if (command === 'build') comprobarVersionNoPublicada();
  return {
  root: command === 'serve' ? 'demo' : '.',
  build: {
    outDir: version,
    emptyOutDir: true,
    lib: {
      entry: 'src/main.js',
      formats: ['es'],
      fileName: () => 'remote.js',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
  plugins: [
    {
      name: 'copiar-demo-y-raiz',
      closeBundle() {
        if (fs.existsSync('demo/index.html')) {
          fs.copyFileSync('demo/index.html', `${version}/index.html`);
        }
        fs.writeFileSync(
          'index.html',
          `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=./${version}/"><title>Tienda UCJC · Compra C</title><a href="./${version}/">Ir a ${version}</a>\n`
        );
      },
    },
  ],
  };
});
