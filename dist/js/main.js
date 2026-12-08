document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

const screening = document.querySelector('.screening');
if (screening) {
  const player = screening.querySelector('.player');
  const fallback = screening.querySelector('.youtube-link');
  document.querySelectorAll('[data-player]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !screening.showModal) return;
      event.preventDefault();
      const title = link.closest('article').querySelector('h2').textContent;
      screening.querySelector('h2').textContent = title;
      const youtube = link.dataset.player === 'youtube';
      const media = document.createElement(youtube ? 'iframe' : 'video');
      media.title = title;
      fallback.hidden = !youtube;
      if (youtube) {
        fallback.href = link.href;
        const id = new URL(link.href).searchParams.get('v');
        media.allow = 'autoplay; fullscreen; picture-in-picture';
        media.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
      } else {
        media.controls = true;
        media.playsInline = true;
        media.src = link.href;
      }
      player.replaceChildren(media);
      screening.showModal();
      if (!youtube) media.play().catch(() => {}); // Native controls remain available.
    });
  });
  screening.addEventListener('close', () => player.replaceChildren());
  screening.addEventListener('click', event => {
    if (event.target === screening) screening.close();
  });
}
