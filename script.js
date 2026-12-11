(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const assets = window.WORKSHOP_ASSETS || {};
  const legacy = window.LEGACY_PROJECT_ROUTES || {};
  function redirectLegacy() {
    const target = legacy[location.hash.slice(1)];
    if (target) location.replace(target);
  }
  redirectLegacy();
  window.addEventListener('hashchange', redirectLegacy);
  document.querySelectorAll('[data-art]').forEach(img => {
    const replacement = assets[img.dataset.art];
    if (replacement && replacement !== img.getAttribute('src')) {
      const fallback = img.src;
      img.addEventListener('error', () => { img.src = fallback; }, { once: true });
      img.src = replacement;
    }
  });
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.project-card')];
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    cards.forEach(card => {
      card.hidden = button.dataset.filter !== 'All' && !card.dataset.categories.split(' ').includes(button.dataset.filter);
      if (!card.hidden) card.style.setProperty('--order', count++);
    });
    document.getElementById('project-count').textContent = `${count} project${count === 1 ? '' : 's'}`;
  }));
  const switchButton = document.getElementById('circuit-switch');
  if (switchButton) {
    const illustration = document.getElementById('circuit-art');
    illustration.src = assets.circuitOff || illustration.src;
    switchButton.addEventListener('click', () => {
      const on = switchButton.getAttribute('aria-pressed') !== 'true';
      switchButton.setAttribute('aria-pressed', String(on));
      switchButton.setAttribute('aria-label', on ? 'Turn off the circuit light' : 'Turn on the circuit light');
      switchButton.querySelector('.switch-label').textContent = on ? 'switch off' : 'switch on';
      illustration.src = on ? (assets.circuitOn || '/illustrations/circuit-on.svg') : (assets.circuitOff || '/illustrations/circuit-off.svg');
      document.getElementById('circuit-status').textContent = on ? 'Connection made. Let’s see what we can build.' : 'Every good connection starts somewhere.';
    });
  }
  const workbench = document.querySelector('.workbench');
  if (workbench && assets.heroVideo) {
    const still = workbench.querySelector('img');
    const control = workbench.querySelector('button');
    const video = document.createElement('video');
    video.muted = true; video.loop = true; video.playsInline = true;
    video.poster = assets.heroVideo.poster; video.preload = 'none';
    video.setAttribute('aria-label', still.alt); video.hidden = true;
    workbench.insertBefore(video, control);
    let userPaused = false;
    function showStill() { video.pause(); video.hidden = true; still.hidden = false; control.hidden = true; }
    async function play() {
      if (reduceMotion.matches) { showStill(); return; }
      if (!video.getAttribute('src')) video.src = assets.heroVideo.src;
      try {
        await video.play(); video.hidden = false; still.hidden = true; control.hidden = false;
        control.textContent = 'Pause illustration';
      } catch { showStill(); }
    }
    control.addEventListener('click', () => {
      if (video.paused) { userPaused = false; play(); }
      else { userPaused = true; video.pause(); control.textContent = 'Play illustration'; }
    });
    video.addEventListener('error', showStill);
    reduceMotion.addEventListener('change', () => { if (reduceMotion.matches) showStill(); else if (!userPaused) play(); });
    play();
  }
  document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
    const gallery = document.getElementById(button.dataset.gallery);
    gallery.scrollBy({ left: Number(button.dataset.direction) * gallery.clientWidth, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
  }));
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    let opener;
    document.querySelectorAll('[data-enlarge]').forEach(button => button.addEventListener('click', () => {
      opener = button;
      const source = button.querySelector('img');
      const target = lightbox.querySelector('img');
      target.src = source.src; target.alt = source.alt;
      lightbox.querySelector('[data-original]').href = source.src;
      lightbox.showModal(); lightbox.scrollTop = 0;
    }));
    lightbox.querySelector('[data-close-lightbox]').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  }
})();
