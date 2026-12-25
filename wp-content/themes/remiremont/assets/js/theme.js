/* Aucune dépendance. Menus au clavier, diaporama pausable, contenus tiers chargés à la demande. */
(function () {
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.menu-bouton');
  burger?.addEventListener('click', () => {
    const open = nav.classList.toggle('ouverte');
    burger.setAttribute('aria-expanded', open);
  });
  const buttons = [...document.querySelectorAll('.sous-menu-bouton')];
  const close = (b) => b.setAttribute('aria-expanded', 'false');
  buttons.forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    buttons.filter((o) => !o.parentElement.contains(b)).forEach(close);
    b.setAttribute('aria-expanded', String(!open));
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) buttons.forEach(close); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = buttons.filter((b) => b.getAttribute('aria-expanded') === 'true' && b.parentElement.contains(document.activeElement));
    if (open.length) { const b = open[open.length - 1]; close(b); b.focus(); }
    else if (nav?.classList.contains('ouverte')) { nav.classList.remove('ouverte'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); }
  });
  nav?.addEventListener('focusout', (e) => {
    buttons.forEach((b) => { if (e.relatedTarget && !b.parentElement.contains(e.relatedTarget)) close(b); });
  });

  const slides = [...document.querySelectorAll('.diapos img')];
  const pause = document.querySelector('.diapo-pause');
  if (slides.length > 1 && pause) {
    let i = 0, timer = null;
    const play = () => { timer = setInterval(() => {
      slides[i].classList.remove('actif'); i = (i + 1) % slides.length; slides[i].classList.add('actif');
    }, 5000); pause.textContent = 'Arrêter le diaporama'; };
    const stop = () => { clearInterval(timer); timer = null; pause.textContent = 'Lancer le diaporama'; };
    pause.hidden = false;
    pause.addEventListener('click', () => (timer ? stop() : play()));
    matchMedia('(prefers-reduced-motion: reduce)').matches ? stop() : play();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-integration]');
    if (!btn) return;
    const box = btn.closest('.integration');
    const frame = document.createElement('iframe');
    frame.src = btn.dataset.integration;
    frame.title = btn.dataset.titre;
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(frame);
    box.classList.add('chargee');
    frame.focus();
  });
})();
