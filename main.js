(() => {
  'use strict';

  const bookmark = document.getElementById('bookmark-link');
  const status = document.getElementById('install-status');
  const copyButton = document.getElementById('copy-bookmark');
  const copyMessage = document.getElementById('copy-message');
  let url = '';

  async function prepare() {
    try {
      const response = await fetch('./blackpilot.js', { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const source = await response.text();
      if (!source.includes('livarium-blackpilot-dec2026')) {
        throw new Error('Fichier BlackPilot non reconnu.');
      }
      // A self-contained bookmarklet: it works inside Livarium without
      // loading scripts from GitHub Pages or requiring third-party permissions.
      url = 'javascript:' + encodeURIComponent(source);
      bookmark.href = url;
      bookmark.classList.remove('is-loading');
      copyButton.disabled = false;
      status.textContent = 'Favori prêt à être glissé';
    } catch (error) {
      bookmark.href = './installer.html';
      bookmark.classList.remove('is-loading');
      status.textContent = 'Utilise plutôt l’installeur alternatif';
      copyMessage.textContent = 'Chargement indisponible : ' + error.message;
    }
  }

  bookmark.addEventListener('click', event => {
    if (!url) return; // fallback installer.html link
    event.preventDefault();
    copyMessage.textContent = 'Glisse ce bouton dans la barre des favoris ; ne clique pas dessus depuis cette page.';
  });

  copyButton.addEventListener('click', async () => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      copyMessage.textContent = 'URL du favori copiée. Colle-la dans le champ URL d’un favori Chrome.';
    } catch (_) {
      const area = document.createElement('textarea');
      area.value = url;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;left:8px;top:8px;opacity:.01';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      copyMessage.textContent = ok ? 'URL du favori copiée.' : 'Copie impossible : utilise l’installeur alternatif.';
    }
  });
  prepare();
})();
