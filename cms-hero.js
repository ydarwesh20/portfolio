(() => {
  const host = document.getElementById('heroMontage');
  const toggle = document.getElementById('montageToggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!host || !toggle) return;

  host.style.backgroundImage = 'none';
  if (reduced.matches || navigator.connection?.saveData) return;

  const video = document.createElement('video');
  video.defaultMuted = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.src = '/hero-montage-v2.mp4';
  video.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
  host.replaceChildren(video);

  let paused = false;
  let visible = true;

  function sync() {
    if (paused || !visible || document.hidden || reduced.matches) {
      video.pause();
      return;
    }
    video.play().catch(() => {});
  }

  video.addEventListener('playing', () => { toggle.hidden = false; }, {once: true});
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Play background' : 'Pause background';
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(host);
  sync();
})();
