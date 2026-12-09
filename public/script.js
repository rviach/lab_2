// ЛР4, частина 1: чистий JavaScript без фреймворків

// 1. localStorage: системна інформація у футері
const info = { userAgent: navigator.userAgent, platform: navigator.platform };
localStorage.setItem('systemInfo', JSON.stringify(info));
const saved = JSON.parse(localStorage.getItem('systemInfo'));
document.getElementById('system-info').textContent =
  `Платформа: ${saved.platform} · ${saved.userAgent}`;

// 2. fetch: коментарі (номер поста = варіант, див. VARIANT)
const VARIANT = 21;
const reviewsList = document.getElementById('reviews-list');
const reviewsStatus = document.getElementById('reviews-status');

async function loadReviews() {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const comments = await res.json();
    reviewsStatus.remove();
    for (const c of comments) {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = c.name;
      li.append(strong, document.createElement('br'), c.body);
      reviewsList.append(li);
    }
  } catch (err) {
    reviewsStatus.textContent = `Не вдалося завантажити відгуки (${err.message})`;
  }
}
loadReviews();

// 3. Модальна форма через 1 хвилину; після закриття більше не відкривається в цій сесії
const modal = document.getElementById('feedback-modal');
const form = document.getElementById('feedback-form');
const formStatus = document.getElementById('feedback-status');
const DISMISSED_KEY = 'feedbackDismissed';

function closeModal() {
  modal.hidden = true;
  sessionStorage.setItem(DISMISSED_KEY, '1');
}

if (!sessionStorage.getItem(DISMISSED_KEY)) {
  setTimeout(() => {
    modal.hidden = false;
  }, 60000);
}

document.getElementById('feedback-close').addEventListener('click', closeModal);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  formStatus.textContent = 'Надсилаємо...';
  const body = Object.fromEntries(new FormData(form));
  body.rating = Number(body.rating); // сервер очікує ціле число
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      formStatus.textContent = data.error || `Помилка ${res.status}`;
      return;
    }
    form.reset();
    formStatus.textContent = 'Дякуємо, повідомлення збережено.';
  } catch {
    formStatus.textContent = 'Немає зв’язку із сервером.';
  }
});

// 4. Перемикач теми: день 07:00–21:00, інакше ніч
function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
}
const hour = new Date().getHours();
applyTheme(hour >= 7 && hour < 21 ? 'light' : 'dark');
document.getElementById('theme-toggle').addEventListener('click', () => {
  applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
});
