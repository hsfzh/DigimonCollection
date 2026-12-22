const partners = [["agumon","아구몬"],["gabumon","가부몬"],["piyomon","피요몬"],["tentomon","텐타몬"],["palmon","팔몬"],["gomamon","쉬라몬"],["patamon","파닥몬"],["plotmon","플롯트몬"]];
const pet = document.querySelector('#pet');
const toggle = document.querySelector('#play');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0, frame = 1, timer;
function draw() {
  pet.src = 'digimon/' + partners[current][0] + '/idle_0' + frame + '.png';
}
function select(step) {
  current = (current + step + partners.length) % partners.length;
  document.querySelector('#name').textContent = pet.alt = partners[current][1];
  frame = 1;
  draw();
}
function animate(enabled) {
  clearInterval(timer);
  timer = enabled ? setInterval(() => {
    frame = 3 - frame;
    draw();
  }, 500) : null;
  toggle.textContent = enabled ? 'Ⅱ' : '▶';
  toggle.setAttribute('aria-label', enabled ? '동작 일시정지' : '동작 재생');
}
document.querySelector('#prev').onclick = () => select(-1);
document.querySelector('#next').onclick = () => select(1);
toggle.onclick = () => animate(!timer);
motion.onchange = () => animate(!motion.matches);
animate(!motion.matches);
