(() => {
  const box = document.getElementById('lightbox');
  if (!box) return;

  const big = box.querySelector('.lb-img');
  const cap = box.querySelector('.lb-cap');
  const shots = [...document.querySelectorAll('.shot')];
  let index = 0;

  const show = (n) => {
    index = (n + shots.length) % shots.length;
    const thumb = shots[index].querySelector('img');
    big.src = thumb.currentSrc || thumb.src;
    big.alt = thumb.alt;
    cap.textContent = `${shots[index].dataset.color}, ${index + 1} of ${shots.length}`;
  };

  shots.forEach((shot, n) =>
    shot.addEventListener('click', () => {
      show(n);
      box.showModal();
      document.body.classList.add('no-scroll');
    })
  );

  box.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  box.querySelector('.lb-close').addEventListener('click', () => box.close());

  // Click on the backdrop (the dialog itself, which has no padding) closes it.
  box.addEventListener('click', (e) => {
    if (e.target === box) box.close();
  });

  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  // Swipe on touch screens.
  let startX = null;
  box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });

  // Return focus to the thumbnail and restore page scroll.
  box.addEventListener('close', () => {
    document.body.classList.remove('no-scroll');
    shots[index].focus();
  });
})();