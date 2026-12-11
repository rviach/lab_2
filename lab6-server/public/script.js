// Скрипт сайту з ЛР4. Для ЛР6 додано розділ 5: надсилання форми на власний сервер. Варіант 21.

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

// 5. Форма: надсилаємо JSON на власний сервер
const form = document.getElementById('feedback-form');
const formStatus = document.getElementById('feedback-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // без цього браузер перезавантажив би сторінку
  const data = Object.fromEntries(new FormData(form));
  // Поля форми завжди рядки, а сервер чекає число. Порожнє поле лишаємо порожнім: Number('') дав би 0
  if (data.rating !== '') data.rating = Number(data.rating);

  formStatus.textContent = 'Надсилаємо...';
  try {
    // Відносна адреса: працює і через localhost, і через IP у локальній мережі
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    formStatus.textContent = result.ok ? result.message : result.error;
    if (response.ok) form.reset(); // очищаємо лише після успіху
  } catch {
    formStatus.textContent = "Немає зв'язку із сервером.";
  }
});
