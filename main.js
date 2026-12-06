(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const bookmark = document.querySelector('#bookmark-link');
  const status = document.querySelector('#install-status');
  const copy = document.querySelector('#copy-bookmark');
  const bottomCopy = document.querySelector('#copy-bottom');
  const feedback = document.querySelector('#copy-message');
  let bookmarkURL = '';

  const elements = [...document.querySelectorAll('[data-reveal]')];
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    elements.forEach(el => observer.observe(el));
  } else {
    elements.forEach(el => el.classList.add('is-visible'));
  }

  async function prepare() {
    try {
      const response = await fetch('./bookmarklet.js', { cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const downloadedSource = await response.text();
      const siteURL = new URL('./', window.location.href).href;
      const source = downloadedSource.replace('__BLACKPILOT_SITE_URL__', siteURL);
      if (!source.includes('__blackpilotPermanentLauncherV1')) throw new Error('Script inattendu');
      bookmarkURL = 'javascript:' + encodeURIComponent(source);
      bookmark.href = bookmarkURL;
      bookmark.classList.remove('is-loading');
      copy.disabled = false;
      status.textContent = 'Prêt à glisser · mises à jour automatiques';
    } catch (error) {
      bookmark.classList.remove('is-loading');
      bookmark.href = './installer.html';
      status.textContent = 'Utiliser l’installeur alternatif';
      feedback.textContent = error.message;
    }
  }
  bookmark?.addEventListener('click', event => {
    if (!bookmarkURL) return;
    event.preventDefault();
    feedback.textContent = 'Glisse le bouton dans la barre des favoris.';
  });
  async function copyBookmark() {
    if (!bookmarkURL) {
      location.href = './installer.html';
      return;
    }
    try {
      await navigator.clipboard.writeText(bookmarkURL);
      feedback.textContent = 'URL copiée. Colle-la dans le champ Adresse d’un favori.';
    } catch (error) {
      const input = document.createElement('textarea');
      input.value = bookmarkURL;
      input.style.cssText = 'position:fixed;left:0;top:0;opacity:.01;z-index:-1';
      document.body.appendChild(input);
      input.focus(); input.select();
      const ok = document.execCommand('copy');
      input.remove();
      feedback.textContent = ok ? 'URL copiée.' : 'Copie impossible : utilise l’installeur hors ligne.';
    }
  }
  copy?.addEventListener('click', copyBookmark);
  bottomCopy?.addEventListener('click', copyBookmark);
  prepare();
})();
