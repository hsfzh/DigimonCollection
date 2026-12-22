// 한 행에 8종, 한 종당 연속된 두 칸을 사용한다.
const spritePreview = (() => {
  const sheet = new Image();
  const size = 72;
  const canvases = document.querySelectorAll('canvas[data-sprite]');
  function draw(canvas, frame = 1) {
    canvas.dataset.frame = frame;
    if (!sheet.naturalWidth) return;
    const tile = Number(canvas.dataset.sprite) * 2 + frame - 1;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(sheet, tile % 16 * size, Math.floor(tile / 16) * size,
      size, size, 0, 0, size, size);
  }
  for (const canvas of canvases) {
    for (const event of ['contextmenu', 'dragstart']) {
      canvas.addEventListener(event, e => e.preventDefault());
    }
  }
  sheet.onload = () => canvases.forEach(canvas => draw(canvas, Number(canvas.dataset.frame || 1)));
  sheet.onerror = () => {
    const notice = document.createElement('p');
    notice.setAttribute('role', 'alert');
    notice.textContent = '도트 미리보기를 불러오지 못했습니다. 페이지를 새로고침해 주세요.';
    document.querySelector('main').prepend(notice);
  };
  sheet.src = 'assets/sprites-preview.webp';
  return { draw };
})();
