// ===== CAROUSEL =====
const carouselState = {};

function initCarousel(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const slides = el.querySelectorAll('.carousel-slide');
  const total = slides.length;
  carouselState[id] = { index: 0, total };

  // Tạo dots
  const dotsContainer = document.getElementById('dots-' + id);
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.onclick = () => goToSlide(id, i);
      dotsContainer.appendChild(dot);
    });
  }

  // Auto-play
  setInterval(() => moveCarousel(id, 1), 4000);
}

function moveCarousel(id, dir) {
  const state = carouselState[id];
  if (!state) return;
  state.index = (state.index + dir + state.total) % state.total;
  updateCarousel(id);
}

function goToSlide(id, index) {
  if (!carouselState[id]) return;
  carouselState[id].index = index;
  updateCarousel(id);
}

function updateCarousel(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const state = carouselState[id];
  const track = el.querySelector('.carousel-track');
  if (track) track.style.transform = `translateX(-${state.index * 100}%)`;
  const dots = el.querySelectorAll('.dot');
  dots.forEach((d, i) => d.classList.toggle('active', i === state.index));
}

// ===== MUSIC TOGGLE =====
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let musicPlaying = false;

function toggleMusic() {
  if (musicPlaying) {
    music.pause();
    musicBtn.textContent = '🎵 Bật nhạc';
    musicPlaying = false;
  } else {
    music.play().catch(() => {});
    musicBtn.textContent = '🔇 Tắt nhạc';
    musicPlaying = true;
  }
}

// Tự phát nhạc khi người dùng tương tác lần đầu
document.addEventListener('click', function startMusic() {
  if (!musicPlaying) {
    music.play().then(() => {
      musicPlaying = true;
      musicBtn.textContent = '🔇 Tắt nhạc';
    }).catch(() => {});
  }
  document.removeEventListener('click', startMusic);
}, { once: true });

// ===== SCROLL ANIMATION =====
function revealOnScroll() {
  const cards = document.querySelectorAll('.place-card, .info-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Khởi tạo tất cả carousel
  const carouselIds = [
    'carousel-aobaaom',
    'carousel-badong',
    'carousel-chuaang',
    'carousel-culaotanquy',
    'carousel-huynhkha',
    'carousel-ruouxuanthanh',
    'carousel-banhtet',
    'carousel-duasap',
    'carousel-bunnuoclèo',
    'carousel-comdep',
    'carousel-banhcanh'
  ];
  carouselIds.forEach(id => initCarousel(id));
  revealOnScroll();
});
