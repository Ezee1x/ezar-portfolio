(() => {
  const study = document.getElementById('qoresites');
  const lightbox = document.getElementById('qs-lightbox');
  const video = document.getElementById('qs-video');
  const defaultTitle = document.title;
  let opener;
  let imageOpener;
  // Optional hosting override: set a real URL here if the host cannot serve the MP4.
  const videoUrl = '';
  if (videoUrl) {
    video.querySelector('source').src = videoUrl;
    document.getElementById('qs-video-link').href = videoUrl;
    video.load();
  }
  function openStudy() {
    if (study.open) return;
    opener = document.activeElement;
    study.showModal();
    study.scrollTop = 0;
    document.title = 'QoreSites — Site intelligence | Ezar Sadeque';
  }
  document.querySelectorAll('a[href="#qoresites"]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      history.pushState(null, '', '#qoresites');
      openStudy();
    });
  });
  study.querySelector('[data-qs-close]').addEventListener('click', () => study.close());
  study.addEventListener('close', () => {
    video.pause();
    document.title = defaultTitle;
    if (location.hash === '#qoresites') history.replaceState(null, '', '#projects');
    const target = opener && opener !== document.body ? opener : document.querySelector('a[href="#qoresites"]');
    target.focus({ preventScroll: true });
  });
  study.querySelector('a[href="#qs-demo"]').addEventListener('click', event => {
    event.preventDefault();
    const demo = document.getElementById('qs-demo');
    demo.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    demo.focus({ preventScroll: true });
  });
  study.querySelectorAll('.qs-enlarge').forEach(button => {
    button.addEventListener('click', () => {
      const source = button.querySelector('img');
      const enlarged = lightbox.querySelector('img');
      imageOpener = button;
      enlarged.src = source.src;
      enlarged.alt = source.alt;
      enlarged.width = source.width;
      enlarged.height = source.height;
      document.getElementById('qs-original').href = source.src;
      lightbox.showModal();
      lightbox.scrollTop = 0;
    });
  });
  lightbox.querySelector('[data-qs-lightbox-close]').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => imageOpener?.focus({ preventScroll: true }));
  function syncHash() {
    if (location.hash === '#qoresites') openStudy();
    else if (study.open) { if (lightbox.open) lightbox.close(); study.close(); }
  }
  window.addEventListener('hashchange', syncHash);
  syncHash();
})();
