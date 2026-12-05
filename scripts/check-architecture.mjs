// Prüft die Schichtgrenzen der Onion-Architektur und gleicht Werte ab, die an zwei Stellen stehen.
// Abhängigkeiten dürfen nur nach innen zeigen: presentation → application → domain.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const errors = [];

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) ? [p] : [];
});
const importsOf = (file) => [...readFileSync(file, 'utf8').matchAll(/(?:import|export)[^'"]*from\s+['"]([^'"]+)['"]/g)].map((m) => m[1]);

const rules = [
  { name: 'domain', dir: 'packages/domain/src', allow: (s) => s.startsWith('./') || s === 'vitest' },
  { name: 'application', dir: 'apps/web/src/application', allow: (s) => s === '@mathe/domain' || s.startsWith('./') || s === 'vitest' },
  { name: 'infrastructure', dir: 'apps/web/src/infrastructure', allow: (s) => s === '@mathe/domain' || s.startsWith('./') || s.startsWith('../application/') },
  {
    name: 'presentation', dir: 'apps/web/src/presentation',
    allow: (s) => !s.includes('infrastructure') && (s === '@mathe/domain' || s.startsWith('.') || s.startsWith('@ionic/') || s === 'react' || s === 'ionicons/icons'),
  },
];

for (const r of rules) {
  for (const file of walk(join(root, r.dir))) {
    for (const spec of importsOf(file)) {
      if (!r.allow(spec)) errors.push(`${relative(root, file)}: Schicht "${r.name}" darf "${spec}" nicht importieren.`);
    }
  }
}

// Gleiche Werte an zwei Stellen: Hosting-Site in firebase.json und OpenTofu.
const site = JSON.parse(readFileSync(join(root, 'firebase.json'), 'utf8')).hosting.site;
const tf = readFileSync(join(root, 'infra/variables.tf'), 'utf8');
const tfSite = tf.match(/variable "site_id"[\s\S]*?default\s*=\s*"([^"]+)"/)?.[1];
if (site !== tfSite) errors.push(`Hosting-Site unterschiedlich: firebase.json "${site}", infra/variables.tf "${tfSite}".`);

if (errors.length) {
  console.error('Architektur-Check fehlgeschlagen:\n' + errors.map((e) => ' - ' + e).join('\n'));
  process.exit(1);
}
console.log('Architektur-Check bestanden.');
