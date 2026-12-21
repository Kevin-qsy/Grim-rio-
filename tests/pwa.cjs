'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {test} = require('node:test');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file));
const manifest = JSON.parse(read('manifest.webmanifest'));

test('Manifesto, ícones e versão dos recursos', () => {
  execFileSync(process.execPath, ['tools/atualizar-cache.cjs', '--check'], {cwd: root});
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.start_url, './');
  for (const n of [192, 512]) assert(manifest.icons.some(i => i.sizes === n+'x'+n && i.purpose === 'any'));
  for (const icon of manifest.icons) {
    const png = read(icon.src);
    assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20), icon.sizes);
  }
});
for (const base of ['https://teste.github.io/', 'https://teste.github.io/Grimorio-2/']) {
  test('Instalação e acesso sem rede em '+base, async () => {
    const events = {}, cached = new Map(), removed = [];
    const before = 'grimorio-pwa:'+base+':anterior';
    const unrelated = 'grimorio-pwa:'+base+'outro/:versao';
    let name, claimed = false;
    const cache = {
      async addAll(requests) {
        for (const r of requests) {
          assert.ok(r.url.startsWith(base));
          const file = r.url.slice(base.length);
          assert(!cached.has(r.url));
          cached.set(r.url,read(file));
        }
      },
      keys: async () => [...cached.keys()].map(url => ({url}))
    };
    const self = {registration:{scope:base}, clients:{claim(){claimed=true}},
      addEventListener(key,fn){events[key] = fn}};
    const caches = {
      async open(k){name = k; return cache},
      keys:async()=>[before,unrelated,name],
      async delete(k){removed.push(k)},
      async match(url, opts){assert.equal(opts.cacheName,name);return cached.get(url)}
    };
    vm.runInNewContext(read('sw.js').toString(), {URL,Request,caches,self,fetch(){throw Error('Sem rede')}});
    function dispatch(key, params = {}){
      let result;
      events[key]({...params,waitUntil(p){result=p},respondWith(p){result=p}});
      return result;
    }
    await dispatch('install');
    await dispatch('activate');
    assert(claimed);
    assert.deepEqual(removed,[before]);
    let state;
    await dispatch('message',{data:'check-offline',ports:[{postMessage(msg){state=msg}}]});
    assert.equal(state,'ready');
    const get = resource => dispatch('fetch',{request:new Request(new URL(resource,base))});
    for(const file of ['index.html','criar.html','regras.html','cartas.html','ficha.html']){
      const html = (await get(file+'?teste=1#exemplo-guardiao')).toString();
      assert.equal(html,read(file).toString());
      assert(html.includes('rel="manifest"') && html.includes('src="./pwa.js"'));
      for(const [,url] of html.matchAll(/(?:src|href)="([^"#]+)"/g)) assert(await get(url),url);
    }
    assert.deepEqual(await get('./#arquivadas'),read('index.html'));
    for(const s of manifest.shortcuts) assert(await get(s.url));
    for(const url of cached.keys()) assert.deepEqual(await get(url),cached.get(url));
    assert.equal(get('https://example.org/'),undefined);
    assert.equal(get('backup.json'),undefined);
    assert.equal(get('sw.js'),undefined);
    if(base.endsWith('2/')) assert.equal(get('/index.html'),undefined);
  });
}
