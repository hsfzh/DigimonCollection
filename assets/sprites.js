const query = document.querySelector('#query');
const stage = document.querySelector('#stage');
const pause = document.querySelector('#pause');
const library = document.querySelector('.library');
const groups = Array.from(library.querySelectorAll('.stage-group'), section => ({
  section,
  label: section.querySelector('h2 span'),
  name: section.querySelector('td').textContent,
  cards: Array.from(section.querySelectorAll('tr'), row => ({
    row, canvas: row.querySelector('canvas'), text: row.textContent.toLowerCase()
  }))
}));
const total = groups.reduce((sum, group) => sum + group.cards.length, 0);

function update() {
  const term = query.value.trim().toLowerCase();
  let count = 0;
  for (const {section, label, name, cards} of groups) {
    let matches = 0;
    for (const {row, canvas, text} of cards) {
      row.hidden = (stage.value !== '' && stage.value !== name) || !text.includes(term);
      if (!row.hidden) {
        matches++;
        spritePreview.draw(canvas, frame);
      }
    }
    section.hidden = matches === 0;
    label.textContent = term ? matches + ' / ' + cards.length + '종' : cards.length + '종';
    count += matches;
  }
  document.querySelector('#total').textContent = count
    ? (count === total ? '전체 ' + total + '종' : '전체 ' + total + '종 중 ' + count + '종')
    : '검색 결과가 없습니다. 다른 이름이나 단계를 선택해 주세요.';
}

let frame = 1;
let timer;
function setPaused(paused) {
  clearInterval(timer);
  if (!paused) timer = setInterval(() => {
    if (document.hidden) return;
    frame = 3 - frame;
    for (const {cards} of groups) {
      for (const {row, canvas} of cards) {
        if (!row.hidden) spritePreview.draw(canvas, frame);
      }
    }
  }, 500);
  library.classList.toggle('paused', paused);
  pause.textContent = paused ? '▶ 재생' : 'Ⅱ 일시정지';
}

pause.onclick = () => setPaused(!library.classList.contains('paused'));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
motion.onchange = () => setPaused(motion.matches);
setPaused(motion.matches);
query.oninput = stage.onchange = update;
window.addEventListener('pageshow', update);
update();

