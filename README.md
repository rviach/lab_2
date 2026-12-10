# Резюме: Раделицький В'ячеслав, КБ-206

Лабораторні роботи №2–5 з дисципліни «Технології вебпрограмування», варіант 21.

- `index.html`, `styles.css`, `script.js`: статичний сайт.
- `lab_2_react/`: той самий сайт на React, Vite і Tailwind CSS.

## Запуск

```bash
# статичний сайт
python3 -m http.server 8080      # http://localhost:8080

# React
cd lab_2_react
npm install
npm run dev                      # http://localhost:5173
npm run build                    # збірка в dist/
```

## Розгортання на Vercel

| Проєкт | Root Directory | Framework Preset | Build Command | Output Directory |
|---|---|---|---|---|
| Статичний сайт | `./` | Other | немає | немає |
| React | `lab_2_react` | Vite | `npm run build` | `dist` |

Частину коду написано з допомогою Claude Code.
