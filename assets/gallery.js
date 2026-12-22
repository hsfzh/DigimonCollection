(() => {
  const gallery = document.querySelector('.gallery');
  const teams = gallery.querySelectorAll('.team');
  const buttons = gallery.querySelectorAll('.stage-picker button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let visible = false;
  let timer;

  function show(index) {
    teams[active].hidden = true;
    buttons[active].setAttribute('aria-pressed', 'false');
    active = index;
    teams[active].hidden = false;
    buttons[active].setAttribute('aria-pressed', 'true');
  }

  function schedule() {
    clearInterval(timer);
    if (!visible || document.hidden || reduced.matches || gallery.matches(':focus-within')) return;
    timer = setInterval(() => show((active + 1) % teams.length), 4000);
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => {
    if (active !== index) show(index);
    schedule();
  }));
  gallery.addEventListener('focusin', schedule);
  gallery.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(gallery);
})();
