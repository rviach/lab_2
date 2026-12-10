// ЛР4, частина 1: чистий JavaScript без фреймворків. Варіант 21.

// 1. Дані про ОС і браузер: зберігаємо в localStorage, потім показуємо весь його вміст у футері
const systemInfo = {
  'Браузер (userAgent)': navigator.userAgent,
  'Платформа': navigator.platform,
  'Мова': navigator.language,
  'Ядер процесора': navigator.hardwareConcurrency,
  'Екран': `${screen.width}×${screen.height}`,
  'Часовий пояс': Intl.DateTimeFormat().resolvedOptions().timeZone,
  'Cookie дозволено': navigator.cookieEnabled ? 'так' : 'ні',
};
for (const [key, value] of Object.entries(systemInfo)) {
  localStorage.setItem(key, value);
}

const infoList = document.getElementById('system-info');
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  const dt = document.createElement('dt');
  const dd = document.createElement('dd');
  dt.textContent = key;
  dd.textContent = localStorage.getItem(key);
  infoList.append(dt, dd);
}

// 2. Відгуки роботодавців: номер поста дорівнює номеру варіанта
const VARIANT = 21;
const reviewsList = document.getElementById('reviews-list');
const reviewsStatus = document.getElementById('reviews-status');

async function loadReviews() {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
    // fetch не вважає 404 чи 500 помилкою, тому статус перевіряємо самі
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const comments = await response.json();
    for (const comment of comments) {
      const li = document.createElement('li');
      const author = document.createElement('strong');
      const text = document.createElement('p');
      // textContent, а не innerHTML: чужий текст не має виконатися як розмітка
      author.textContent = `${comment.name} (${comment.email})`;
      text.textContent = comment.body;
      li.append(author, text);
      reviewsList.append(li);
    }
    reviewsStatus.remove();
  } catch (error) {
    reviewsStatus.textContent = `Не вдалося завантажити відгуки (${error.message})`;
  }
}
loadReviews();

// 3. Модальне вікно з формою: саме відкривається через 1 хвилину
const SHOW_AFTER_MS = 60000;
const DISMISSED_KEY = 'feedbackDismissed';
const modal = document.getElementById('feedback-modal');

function openModal() {
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
  // sessionStorage живе до закриття вкладки, тому після оновлення сторінки вікно не набридає
  sessionStorage.setItem(DISMISSED_KEY, '1');
}

setTimeout(() => {
  if (!sessionStorage.getItem(DISMISSED_KEY)) openModal();
}, SHOW_AFTER_MS);

document.getElementById('feedback-open').addEventListener('click', openModal);
document.getElementById('feedback-close').addEventListener('click', closeModal);

// 4. Тема: з 07:00 до 21:00 денна, в інший час нічна; кнопка перемикає вручну
function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
}

const hour = new Date().getHours();
applyTheme(hour >= 7 && hour < 21 ? 'light' : 'dark');

document.getElementById('theme-toggle').addEventListener('click', () => {
  applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
});
