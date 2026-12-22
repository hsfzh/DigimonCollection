// 72px 원본 기준 발바닥 범위 [왼쪽, 오른쪽 끝 다음 칸].
// 두 자세의 범위가 다를 때만 두 번째 값을 둔다.
const partners = [
  { id: 'agumon', name: '아구몬', feet: [[29, 53]] },
  { id: 'gabumon', name: '가부몬', feet: [[22, 48]] },
  { id: 'piyomon', name: '피요몬', feet: [[22, 43]] },
  { id: 'tentomon', name: '텐타몬', feet: [[21, 54]] },
  { id: 'palmon', name: '팔몬', feet: [[20, 53], [19, 54]] },
  // 쉬라몬은 발톱 바로 위의 폭을 쓴다.
  { id: 'gomamon', name: '쉬라몬', feet: [[19, 49]] },
  { id: 'patamon', name: '파닥몬', feet: [[23, 51]] },
  // 플롯트몬은 두 자세 모두 세 발의 바깥 폭과 각 발바닥의 높이를 사용한다.
  { id: 'plotmon', name: '플롯트몬', feet: [[19, 56]], soles: [65, 68, 63] }
];
const pet = document.querySelector('#pet');
const ground = pet.closest('.ground');
const toggle = document.querySelector('#play');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0, frame = 1, timer;
function draw() {
  const { feet, soles } = partners[current];
  const [left, right] = feet[frame - 1] ?? feet[0];
  const center = (left + right) / 2;
  const baseline = soles ? soles.reduce((sum, y) => sum + y, 0) / soles.length : 68;
  pet.style.left = (36 - center) / 72 * 100 + '%';
  pet.style.top = (72 - baseline) / 72 * 100 + '%';
  ground.style.setProperty('--shadow-height', soles ? '12.5%' : '5%');
  ground.style.setProperty('--foot-width', (right - left) / 72 * 100 + '%');
  spritePreview.draw(pet, frame);
}
function select(step) {
  current = (current + step + partners.length) % partners.length;
  document.querySelector('#name').textContent = partners[current].name;
  pet.setAttribute('aria-label', partners[current].name);
  pet.dataset.id = partners[current].id;
  pet.dataset.sprite = document.querySelector('.team [data-id="' + pet.dataset.id + '"]').dataset.sprite;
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
draw();
animate(!motion.matches);
