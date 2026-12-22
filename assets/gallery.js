(() => {
  const slides = document.querySelector('.slides');
  const teams = slides.querySelectorAll('.team');
  const dots = document.querySelectorAll('.slide-dots button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const count = teams.length;
  let active = 0;
  let position = 0;
  let visible = false;
  let timer, animation, drag;

  // 한 화면을 1로 두고 마지막 장과 첫 장도 서로 이어 붙인다.
  function distance(delta) {
    return delta - count * Math.round(delta / count);
  }

  function render(value) {
    position = value;
    teams.forEach((team, index) => {
      const offset = distance(index - position);
      team.style.transform = 'translate3d(' + offset * 100 + '%,0,0)';
    });
  }

  function schedule() {
    clearTimeout(timer);
    if (!visible || document.hidden || reduced.matches || drag) return;
    timer = setTimeout(() => show(active + 1), 2000);
  }

  function show(index) {
    cancelAnimationFrame(animation);
    active = (index + count) % count;
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-pressed', i === active);
      teams[i].inert = i !== active;
    });
    const start = position;
    const delta = distance(active - start);
    const duration = Math.min(580, 460 * Math.sqrt(Math.abs(delta)));
    const began = performance.now();

    function step(now) {
      const t = reduced.matches || !duration ? 1 : Math.min(1, Math.max(0, now - began) / duration);
      if (t === 1) {
        render(active);
        return;
      }
      render(start + delta * (1 - (1 - t) ** 3));
      animation = requestAnimationFrame(step);
    }
    step(began);
    schedule();
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => {
    if (!drag) show(index);
  }));

  slides.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || drag) return;
    slides.setPointerCapture(event.pointerId);
    clearTimeout(timer);
    cancelAnimationFrame(animation);
    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      start: position, width: slides.clientWidth, time: event.timeStamp
    };
  });

  slides.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const shift = (drag.x - event.clientX) / drag.width;
    render(drag.start + Math.max(-1, Math.min(1, shift)));
  });

  slides.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = drag.x - event.clientX;
    const dy = drag.y - event.clientY;
    const speed = Math.abs(dx) / Math.max(1, event.timeStamp - drag.time);
    const swipe = Math.abs(dx) > Math.abs(dy) &&
      (Math.abs(dx) >= Math.min(90, drag.width * 0.2) || (Math.abs(dx) >= 24 && speed > 0.45));
    const origin = Math.round(drag.start);
    drag = null;
    show(swipe ? origin + Math.sign(dx) : origin);
  });

  slides.addEventListener('lostpointercapture', event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    show(active);
  });

  teams.forEach(team => { team.hidden = false; });
  show(0);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(slides);
})();
