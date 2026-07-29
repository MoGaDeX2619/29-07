const song = document.getElementById('song');

function tryPlaySong() {
  if (!song) return;
  song.play().catch(() => {
    // El navegador puede bloquear autoplay con sonido.
  });
}

window.addEventListener('load', tryPlaySong);

document.addEventListener('click', tryPlaySong, { once: true, capture: true });
document.addEventListener('touchstart', tryPlaySong, { once: true, capture: true });
