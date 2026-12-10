import { useEffect, useState } from 'react';

// Системна інформація: ефект пише її в localStorage, а футер показує те, що звідти прочитав
function Footer() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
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
    setEntries(Object.entries(localStorage));
  }, []);

  return (
    <footer className="bg-teal-800 p-6 text-center text-sm text-white">
      <p>© 2026 Раделицький В'ячеслав. Резюме для лабораторних робіт.</p>
      <dl className="mx-auto mt-3 grid max-w-4xl grid-cols-[max-content_1fr] gap-x-4 gap-y-0.5 text-left text-xs text-teal-200">
        {entries.map(([key, value]) => (
          <div key={key} className="contents">
            <dt>{key}</dt>
            <dd className="break-all">{value}</dd>
          </div>
        ))}
      </dl>
    </footer>
  );
}

export default Footer;
