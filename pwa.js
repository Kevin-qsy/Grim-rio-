// Um único registro para todas as telas. Os controles só existem no Hub.
(() => {
  'use strict';
  const status = document.getElementById('offline-state');
  const button = document.getElementById('install');
  const help = document.getElementById('install-help');
  const standalone = matchMedia('(display-mode: standalone)');
  let installed = navigator.standalone === true;
  let promptEvent;

  function message(text, ready = false) {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle('ready', ready);
  }

  function showInstall() {
    const hide = installed || standalone.matches;
    button.hidden = hide || !promptEvent;
    help.hidden = hide || !!promptEvent;
  }

  if (!window.isSecureContext || !/^https?:$/.test(location.protocol)) {
    message('Para instalar e usar offline, abra o site por HTTPS ou em localhost.');
    return;
  }

  if (button) {
    const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    document.getElementById('install-text').textContent = apple
      ? 'No Safari, toque em Compartilhar e em “Adicionar à Tela de Início”. Se aparecer, ative “Abrir como App da Web” e toque em Adicionar.'
      : /Android/.test(navigator.userAgent)
        ? 'Abra o site no Chrome. No menu ⋮, escolha “Adicionar à tela inicial” e depois “Instalar”.'
        : 'No Chrome ou Edge, procure o ícone de instalação na barra de endereço ou a opção de instalar no menu do navegador. No Safari do Mac, use Arquivo e “Adicionar ao Dock”.';
    showInstall();
    standalone.addEventListener?.('change', showInstall);
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      promptEvent = event;
      showInstall();
    });
    window.addEventListener('appinstalled', () => {
      installed = true;
      promptEvent = null;
      showInstall();
    });
    button.onclick = async () => {
      const event = promptEvent;
      if (!event) return;
      promptEvent = null;
      try {
        await event.prompt();
        installed = installed || (await event.userChoice).outcome === 'accepted';
      } catch {
        help.open = true;
      }
      showInstall();
    };
  }

  if (!('serviceWorker' in navigator)) {
    message('O modo offline não está disponível neste navegador.');
    return;
  }

  const scope = new URL('./', location.href).href;
  const failure = () => message('Acesso offline indisponível. Reconecte e recarregue a página.');
  async function connect() {
    const reg = await navigator.serviceWorker.register('./sw.js', { scope, updateViaCache: 'none' });
    if (!status) return;
    function observe() {
      if (reg.waiting && reg.active) document.getElementById('app-update').hidden = false;
      const worker = reg.installing;
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'redundant' && !reg.active) failure();
        if (worker.state === 'installed' && reg.active) document.getElementById('app-update').hidden = false;
      });
    }
    observe();
    reg.addEventListener('updatefound', observe);
    const active = await navigator.serviceWorker.ready;
    if (active.scope !== scope || !active.active) return failure();
    const channel = new MessageChannel();
    const timer = setTimeout(failure, 25000);
    channel.port1.onmessage = ({ data }) => {
      clearTimeout(timer);
      channel.port1.close();
      if (data === 'ready') message('Disponível offline', true);
      else failure();
    };
    active.active.postMessage('check-offline', [channel.port2]);
  }
  connect().catch(failure);
  window.addEventListener('online', () => {
    if (status && !status.classList.contains('ready')) connect().catch(failure);
  });
})();
