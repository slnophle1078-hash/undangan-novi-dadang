// 1. Nama tamu dari parameter URL (?to=Nama+Tamu)
const params = new URLSearchParams(window.location.search);
const guestParam = params.get('to');
if (guestParam && guestParam.trim()) {
  const cleanName = guestParam.trim();
  document.getElementById('guestName').textContent = cleanName;
  document.getElementById('namaTamu').value = cleanName;
}

// 2. Kelopak bunga mahogany & cream jatuh pelan
const petalLayer = document.getElementById('petalLayer');
const petalColors = ['#6b1810', '#8f291e', '#f3e5d2', '#d4b483', '#4c0d07'];

function createPetals(count = 18) {
  if (!petalLayer) return;
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    const size = 9 + Math.random() * 9;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 0.78}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.backgroundColor = petalColors[i % petalColors.length];
    petal.style.animationDuration = `${8 + Math.random() * 8}s`;
    petal.style.animationDelay = `${-Math.random() * 10}s`;
    petalLayer.appendChild(petal);
  }
}
createPetals(18);

// 3. Transisi huruf saat di-scroll (bertahap per section & elemen)
const revealElements = Array.from(document.querySelectorAll('.reveal-text'));

// Beri jeda bertahap otomatis (stagger) untuk elemen di dalam section yang sama
document.querySelectorAll('.content-section').forEach((section) => {
  const itemsInSection = section.querySelectorAll('.reveal-text');
  itemsInSection.forEach((el, idx) => {
    el.style.transitionDelay = `${idx * 110}ms`;
  });
});

function checkReveals() {
  const triggerBottom = window.innerHeight * 0.9;
  const triggerTop = window.innerHeight * 0.05;

  revealElements.forEach((el) => {
    // Abaikan elemen di luar hero yang masih berada di dalam main tersembunyi
    if (el.closest('#invitationBody') && !invitationBody.classList.contains('opened')) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const isInViewport = rect.top < triggerBottom && rect.bottom > triggerTop;

    if (isInViewport) {
      el.classList.add('is-visible');
    } else if (rect.top >= window.innerHeight) {
      // Reset jika di-scroll kembali ke atas agar transisinya bisa terlihat lagi
      el.classList.remove('is-visible');
    }
  });
}

window.addEventListener('scroll', checkReveals, { passive: true });
window.addEventListener('resize', checkReveals);
window.addEventListener('load', () => {
  setTimeout(checkReveals, 80);
});

// 4. Buka undangan & kontrol musik
const btnOpen = document.getElementById('btnOpen');
const invitationBody = document.getElementById('invitationBody');
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let playing = false;

function setMusic(state) {
  if (state) {
    bgMusic.play().then(() => {
      playing = true;
      musicBtn.innerHTML = '&#10074;&#10074;';
      musicBtn.classList.add('playing');
    }).catch(() => {});
  } else {
    bgMusic.pause();
    playing = false;
    musicBtn.innerHTML = '&#9835;';
    musicBtn.classList.remove('playing');
  }
}

btnOpen.addEventListener('click', () => {
  invitationBody.classList.add('opened');
  setMusic(true);
  invitationBody.scrollIntoView({ behavior: 'smooth' });
  setTimeout(checkReveals, 180);
  setTimeout(checkReveals, 550);
});

musicBtn.addEventListener('click', () => {
  setMusic(!playing);
});

// 5. Countdown menuju 26 Desember 2026 pukul 09.00 WIB
const targetTime = new Date('2026-12-26T09:00:00+07:00').getTime();
function renderCountdown() {
  const diff = Math.max(0, targetTime - Date.now());
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(d).padStart(2, '0');
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}
renderCountdown();
setInterval(renderCountdown, 1000);

// 6. Link Google Calendar
document.getElementById('btnCalendar').href =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent('The Wedding of Novi & Dadang') +
  '&dates=20261226T020000Z/20261226T080000Z' +
  '&details=' + encodeURIComponent('Akad Nikah & Resepsi Pernikahan Novi Oktoviani & Dadang Abdul Fatah') +
  '&location=' + encodeURIComponent('Yayasan Al-Musthofa Al Islami, Majalaya, Kabupaten Bandung');

// 7. Salin nomor rekening / e-wallet
function copyText(value, alertMsg) {
  navigator.clipboard.writeText(value)
    .then(() => alert(alertMsg))
    .catch(() => prompt('Salin nomor berikut:', value));
}

// 8. Form ucapan & RSVP
const rsvpForm = document.getElementById('rsvpForm');
const wishesFeed = document.getElementById('wishesFeed');

rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = document.getElementById('namaTamu').value.trim();
  const status = document.getElementById('statusHadir').value;
  const pesan = document.getElementById('pesanUcapan').value.trim();
  if (!nama || !pesan) return;

  const card = document.createElement('div');
  card.className = 'wish-item is-visible';
  card.innerHTML = `
    <strong>${escapeHtml(nama)}</strong>
    <span style="font-size:0.74rem; color:#5c130b; margin-left:6px;">(${escapeHtml(status)})</span>
    <p style="margin-top:4px;">${escapeHtml(pesan)}</p>
  `;
  wishesFeed.prepend(card);
  document.getElementById('pesanUcapan').value = '';
});

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}