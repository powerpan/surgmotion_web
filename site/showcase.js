for (const showcase of document.querySelectorAll('[data-showcase]')) {
  const picker = showcase.querySelector('[data-picker]');
  const buttons = [...picker.querySelectorAll('button')];
  const player = showcase.querySelector('video');
  const detail = showcase.querySelector('[data-detail]:not(button)');
  const answer = showcase.querySelector('[data-answer]:not(button)');
  const assets = new URL('../assets/', document.baseURI);

  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;

      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button));
      }

      player.pause();
      player.poster = new URL(`${button.dataset.clip}.webp`, assets).href;
      player.src = new URL(`${button.dataset.clip}.mp4`, assets).href;
      player.setAttribute('aria-label', button.textContent.trim());
      player.load();
      detail.textContent = button.dataset.detail;
      if (answer) answer.textContent = button.dataset.answer;
    });
  }

  picker.hidden = false;
}

const videos = [...document.querySelectorAll('video')];
for (const video of videos) {
  video.addEventListener('play', () => {
    for (const other of videos) {
      if (other !== video && !other.paused) other.pause();
    }
  });
}
