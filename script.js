// ========== 密码验证 ==========
const PASSWORD_HASH = '33b69c851e9a8c54ef7660a50b4bef10c343a35dd3be265fcaad6a2ef6287491';

async function checkPassword() {
  const input = document.getElementById('passwordInput').value;
  const errorEl = document.getElementById('passwordError');

  if (!input) {
    errorEl.textContent = '输入密码才能打开哦～';
    return;
  }

  const hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  const hashHex = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');

  if (hashHex === PASSWORD_HASH) {
    sessionStorage.setItem('love520_unlocked', '1');
    document.getElementById('passwordGate').style.display = 'none';
    document.body.style.overflow = '';
  } else {
    errorEl.textContent = '密码不对哦，再想想我们的纪念日～';
    document.getElementById('passwordInput').value = '';
    document.getElementById('passwordInput').focus();
  }
}

// 回车触发
document.addEventListener('DOMContentLoaded', function() {
  const input = document.getElementById('passwordInput');
  if (input) {
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') checkPassword();
    });
  }

  // 已解锁则跳过密码页
  if (sessionStorage.getItem('love520_unlocked') === '1') {
    const gate = document.getElementById('passwordGate');
    if (gate) gate.style.display = 'none';
    document.body.style.overflow = '';
  } else {
    document.body.style.overflow = 'hidden';
  }
});

// ========== 背景漂浮的心 ==========
function createFloatingHearts() {
  const container = document.getElementById('hearts-container');
  const hearts = ['❤️', '💕', '💖', '💗', '💝', '🌸', '✨', '💐', '🩷', '💓'];

  function spawnHeart() {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
    heart.style.animationDuration = (Math.random() * 8 + 8) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(heart);

    // 自动清理
    setTimeout(() => heart.remove(), 12000);
  }

  // 初始生成一批
  for (let i = 0; i < 15; i++) {
    setTimeout(spawnHeart, Math.random() * 3000);
  }

  // 持续生成
  setInterval(spawnHeart, 800);
}

createFloatingHearts();

// ========== 滚动 ==========
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// ========== 打开信封 ==========
function openLetter() {
  const envelope = document.getElementById('envelope');
  const content = document.getElementById('letterContent');

  envelope.classList.add('opened');
  content.style.display = 'block';
  content.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // 打开信封时放一波爱心
  spawnBurstHearts(envelope);
}

function spawnBurstHearts(element) {
  const rect = element.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const hearts = ['❤️', '💕', '💖', '💗', '💝', '✨'];

  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('span');
    heart.className = 'click-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = cx + 'px';
    heart.style.top = cy + 'px';
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    heart.style.setProperty('--dx', (Math.random() - 0.5) * 200 + 'px');
    heart.style.setProperty('--dy', -(Math.random() * 150 + 50) + 'px');
    heart.style.animation = `burstAnim 1.2s ease-out forwards`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1300);
  }
}

// 动态注入 burst 动画
const burstStyle = document.createElement('style');
burstStyle.textContent = `
  @keyframes burstAnim {
    0%   { opacity: 1; transform: translate(0, 0) scale(0.5) rotate(0deg); }
    100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1.2) rotate(360deg); }
  }
`;
document.head.appendChild(burstStyle);

// ========== 点击任意位置产生爱心 ==========
document.addEventListener('click', function(e) {
  // 不要干扰按钮和信封点击
  if (e.target.closest('button') || e.target.closest('.envelope') || e.target.closest('input')) return;

  const heart = document.createElement('span');
  heart.className = 'click-heart';
  heart.textContent = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
  heart.style.left = e.clientX + 'px';
  heart.style.top = e.clientY + 'px';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1100);
});

// ========== 计时器 ==========
const startDateInput = document.getElementById('startDate');

// 从 localStorage 读取或设置默认日期（2025-01-01，可以改成你们的纪念日）
const savedDate = localStorage.getItem('loveStartDate') || '2025-01-01';
startDateInput.value = savedDate;

function updateCounter() {
  const startDate = new Date(startDateInput.value + 'T00:00:00');
  const now = new Date();
  const diff = now - startDate;

  if (diff < 0) {
    document.getElementById('days').textContent = '0';
    document.getElementById('hours').textContent = '0';
    document.getElementById('minutes').textContent = '0';
    document.getElementById('seconds').textContent = '0';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

  // 保存日期
  localStorage.setItem('loveStartDate', startDateInput.value);
}

updateCounter();
setInterval(updateCounter, 1000);

// ========== 背景音乐 ==========
let musicPlaying = false;
const audio = new Audio('https://cdn.pixabay.com/audio/2022/10/25/audio_2e79d72f10.mp3');
audio.loop = true;
audio.volume = 0.35;

// 页面加载时尝试自动播放
function tryAutoplay() {
  audio.play().then(() => {
    musicPlaying = true;
    document.getElementById('musicIcon').textContent = '🎶';
    document.getElementById('musicControl').style.background = 'rgba(255, 107, 157, 0.6)';
  }).catch(() => {
    // 浏览器阻止了自动播放，等用户第一次点击时再播
    musicPlaying = false;
  });
}
tryAutoplay();

// 用户在页面上任何点击都会触发首次播放
function resumeMusicOnInteraction() {
  if (!musicPlaying) {
    audio.play().then(() => {
      musicPlaying = true;
      document.getElementById('musicIcon').textContent = '🎶';
      document.getElementById('musicControl').style.background = 'rgba(255, 107, 157, 0.6)';
    }).catch(() => {});
  }
  document.removeEventListener('click', resumeMusicOnInteraction);
  document.removeEventListener('touchstart', resumeMusicOnInteraction);
}
document.addEventListener('click', resumeMusicOnInteraction);
document.addEventListener('touchstart', resumeMusicOnInteraction);

// 右下角按钮手动控制
function toggleMusic() {
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
    document.getElementById('musicIcon').textContent = '🎵';
    document.getElementById('musicControl').style.background = 'rgba(255, 107, 157, 0.3)';
  } else {
    audio.play().then(() => {
      musicPlaying = true;
      document.getElementById('musicIcon').textContent = '🎶';
      document.getElementById('musicControl').style.background = 'rgba(255, 107, 157, 0.6)';
    }).catch(() => {});
  }
}

// ========== 爱心照片墙（根据相册数量自动拼心）==========
const ALBUM_PATH = 'photos/';
const allPhotos = window.ALBUM_PHOTOS || [];

function buildHeartProfile(photoCount) {
  const reference = [6, 9, 11, 11, 11, 9, 7, 5, 3];
  const refSum = reference.reduce((a, b) => a + b, 0);
  const profile = reference.map((w) => {
    let v = Math.round((w / refSum) * photoCount);
    return Math.max(2, v);
  });
  let sum = profile.reduce((a, b) => a + b, 0);
  while (sum > photoCount) {
    const i = profile.indexOf(Math.max(...profile));
    if (profile[i] <= 2) break;
    profile[i] -= 1;
    sum -= 1;
  }
  while (sum < photoCount) {
    const i = profile.indexOf(Math.max(...profile));
    profile[i] += 1;
    sum += 1;
  }
  return profile;
}

function buildHeartLayout(profile) {
  const maxWidth = Math.max(...profile);
  const cols = maxWidth + 4;
  const photoSlots = [];
  const dotSlots = [];
  const splitFirst = profile[0] >= 6 && profile[0] % 2 === 0;

  profile.forEach((width, rowIndex) => {
    const row = rowIndex + 1;

    if (rowIndex === 0 && splitFirst) {
      // 顶部两瓣分开
      const half = width / 2;
      const leftStart = Math.floor((cols - width) / 2) + 1;
      const gapCol = leftStart + half;
      for (let c = 0; c < half; c++) {
        photoSlots.push([row, leftStart + c]);
        photoSlots.push([row, gapCol + 1 + c]);
      }
      dotSlots.push([row, gapCol]);
    } else {
      const startCol = Math.floor((cols - width) / 2) + 1;
      for (let c = 0; c < width; c++) {
        photoSlots.push([row, startCol + c]);
      }
      if (width <= maxWidth - 2) {
        dotSlots.push([row, startCol - 1], [row, startCol + width]);
      }
    }
  });

  const firstWidth = profile[0];
  const topStart = Math.floor((cols - firstWidth) / 2) + 1;
  dotSlots.push([1, topStart - 2], [1, topStart + firstWidth + 1]);

  const bottomRow = profile.length;
  const bottomStart = Math.floor((cols - profile[profile.length - 1]) / 2) + 1;
  const bottomWidth = profile[profile.length - 1];
  if (bottomWidth <= 4) {
    dotSlots.push([bottomRow, bottomStart - 1], [bottomRow, bottomStart + bottomWidth]);
  }

  const uniqueDots = [];
  const seen = new Set();
  dotSlots.forEach(([r, c]) => {
    if (c < 1 || c > cols) return;
    const key = r + ',' + c;
    if (seen.has(key)) return;
    if (photoSlots.some(([pr, pc]) => pr === r && pc === c)) return;
    seen.add(key);
    uniqueDots.push([r, c]);
  });

  return { rows: profile.length, cols, photoSlots, dotSlots: uniqueDots };
}

function albumUrl(filename) {
  return ALBUM_PATH + encodeURIComponent(filename).replace(/%2F/g, '/');
}

function renderHeartGallery(photos) {
  const heartGallery = document.getElementById('heartGallery');
  if (!heartGallery) return;

  const profile = buildHeartProfile(photos.length);
  const layout = buildHeartLayout(profile);

  heartGallery.innerHTML = '';
  heartGallery.style.gridTemplateColumns = 'repeat(' + layout.cols + ', 1fr)';
  heartGallery.style.gridTemplateRows = 'repeat(' + layout.rows + ', 1fr)';

  layout.dotSlots.forEach(([row, col]) => {
    const dot = document.createElement('div');
    dot.className = 'heart-dot';
    dot.style.gridArea = row + ' / ' + col + ' / ' + (row + 1) + ' / ' + (col + 1);
    heartGallery.appendChild(dot);
  });

  layout.photoSlots.forEach(([row, col], i) => {
    const item = document.createElement('div');
    item.className = 'heart-item';
    item.style.gridArea = row + ' / ' + col + ' / ' + (row + 1) + ' / ' + (col + 1);

    if (photos[i]) {
      const img = document.createElement('img');
      img.src = albumUrl(photos[i]);
      img.alt = '回忆 ' + (i + 1);
      img.loading = 'lazy';
      img.onerror = function () {
        this.style.display = 'none';
        item.classList.add('heart-item--fallback');
        item.textContent = '❤️';
      };
      item.appendChild(img);
    }

    heartGallery.appendChild(item);
  });
}

const cardPhotos = allPhotos.slice(-2);

cardPhotos.forEach((file, i) => {
  const card = document.getElementById('card' + i);
  if (card) {
    card.querySelector('.card-bg').style.backgroundImage = "url('" + albumUrl(file) + "')";
  }
});

// 心形用前72张，最后2张给卡片背景
const heartPhotos = allPhotos.length > 2 ? allPhotos.slice(0, -2) : allPhotos;
renderHeartGallery(heartPhotos);

// ========== 滚动渐显动画 ==========
const observerOptions = { threshold: 0.2 };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// 观察所有 section 中的元素
document.querySelectorAll('.msg-card, .heart-item, .heart-dot, .count-item, .paper').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease';
  observer.observe(el);
});

console.log('💖 520 快乐！愿你们的爱情永远甜蜜！');
