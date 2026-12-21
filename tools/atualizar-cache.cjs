// Rode com Node 18+ antes de publicar edições futuras. Sem dependências externas.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const worker = path.join(root, 'sw.js');
const script = fs.readFileSync(worker, 'utf8');
const marker = /\/\/ Início da lista gerada[\s\S]*?\/\/ Fim da lista gerada/;
if (!marker.test(script)) throw Error('Marcadores ausentes em sw.js');
const files = fs.readdirSync(root).filter(f => f !== 'sw.js' && /\.(html|js|css|webmanifest)$/.test(f))
  .concat(fs.readdirSync(path.join(root, 'assets')).filter(f => !f.endsWith('.txt') && !f.startsWith('.')).map(f => 'assets/'+f))
  .sort();
const hash = crypto.createHash('sha256').update(script.replace(marker, ''));
for (const file of files) hash.update(file).update(fs.readFileSync(path.join(root, file)));
const version = hash.digest('hex').slice(0, 16);
const next = script.replace(marker, `// Início da lista gerada
const VERSION = '${version}';
const FILES = ${JSON.stringify(files, null, 2)};
// Fim da lista gerada`);
if (process.argv.includes('--check')) {
  if (next !== script) throw Error('Execute node tools/atualizar-cache.cjs antes de publicar.');
} else fs.writeFileSync(worker, next);
console.log('Cache', version, '·', files.length, 'arquivos');
