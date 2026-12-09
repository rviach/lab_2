# Резюме — Раделицький, КБ-206 (лабораторні 2–5)

- `index.html`, `styles.css`, `script.js` — статичний сайт (ЛР2 частина 1, ЛР3 частина 1, ЛР4 частина 1).
- `lab_2_react/` — React + Vite + Tailwind (ЛР2 частина 2, ЛР3 частина 2, ЛР4 частина 2).
- Сервер для ЛР6 лежить окремо, у `../lab6-server/` (там копія `public/`).

## Локальний запуск

```bash
# статичний сайт
python3 -m http.server 8080      # http://localhost:8080

# React
cd lab_2_react
npm install
npm run dev                      # http://localhost:5173
npm run build                    # збірка в dist/
```

## Розгортання на Vercel (ЛР5) — вручну

1. Створити публічний репозиторій на GitHub і виконати:
   `git remote add origin <url> && git branch -M main && git push -u origin main`
2. Статичний сайт: vercel.com → Add New → Project → вибрати репозиторій,
   Framework Preset: Other, Root Directory: `/`.
3. React: Root Directory: `lab_2_react`, Preset: Vite, Build: `npm run build`, Output: `dist`.
4. Зробити зміну, закомітити і перевірити, що сайт оновився сам.

Примітка: на Vercel немає сервера `/api/contact`, тому форма з ЛР4/ЛР6 там не надсилає дані.
Це очікувано: ЛР6 працює локально на `lab6-server`.
