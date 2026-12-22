(() => {
  const slides = document.querySelector('.slides');
  const teams = slides.querySelectorAll('.team');
  const dots = document.querySelectorAll('.slide-dots button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let visible = false;
  let timer;
  let drag;

  function schedule() {
    clearTimeout(timer);
    if (!visible || document.hidden || reduced.matches || drag) return;
    timer = setTimeout(() => show(active + 1), 2000);
  }

  function show(index) {
    const next = (index + teams.length) % teams.length;
    if (next !== active) {
      slides.style.setProperty('--enter', index > active ? '32px' : '-32px');
      teams[active].hidden = true;
      dots[active].setAttribute('aria-pressed', 'false');
      active = next;
      teams[active].hidden = false;
      dots[active].setAttribute('aria-pressed', 'true');
    }
    schedule();
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => show(index)));

  slides.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || drag) return;
    slides.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    clearTimeout(timer);
  });

  slides.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag = null;
    if (Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(dy)) {
      show(active - Math.sign(dx));
    } else {
      schedule();
    }
  });

  slides.addEventListener('lostpointercapture', event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    schedule();
  });

  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(slides);
})();
