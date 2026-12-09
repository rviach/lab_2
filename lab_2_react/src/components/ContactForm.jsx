import { useEffect, useState } from 'react';

const SHOW_AFTER_MS = 60000;
const STORAGE_KEY = 'feedbackDismissed';

// ЛР4, частина 2: модальна форма через 1 хвилину; після закриття більше не відкривається в цій сесії
function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setIsOpen(true), SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  function close() {
    setIsOpen(false);
    sessionStorage.setItem(STORAGE_KEY, '1');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    setStatus('Надсилаємо...');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus(data.error || `Помилка ${res.status}`);
        return;
      }
      form.reset();
      setStatus('Дякуємо, повідомлення збережено.');
    } catch {
      setStatus('Немає зв’язку із сервером.');
    }
  }

  if (!isOpen) return null;

  const field = 'w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-900';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="feedback-title">
      <div className="w-full max-w-md rounded-xl bg-white p-6 text-gray-800 shadow-xl dark:bg-gray-800 dark:text-gray-100">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="feedback-title" className="text-lg font-semibold">Зворотний зв’язок</h2>
          <button type="button" onClick={close} className="text-gray-500 hover:text-gray-800" aria-label="Закрити">✕</button>
        </div>
        <form onSubmit={handleSubmit} method="POST" className="grid gap-3">
          <label className="grid gap-1">Ім’я<input name="name" required className={field} /></label>
          <label className="grid gap-1">Email<input name="email" type="email" required className={field} /></label>
          <label className="grid gap-1">Телефон<input name="phone" type="tel" className={field} /></label>
          <label className="grid gap-1">Повідомлення<textarea name="message" rows="3" required className={field} /></label>
          <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Надіслати</button>
        </form>
        {status && <p className="mt-3 text-sm">{status}</p>}
      </div>
    </div>
  );
}

export default ContactForm;
