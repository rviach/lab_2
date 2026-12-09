import { useEffect, useState } from 'react';

// ЛР4, частина 2: системна інформація зберігається в localStorage і показується у футері
function Footer() {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    const data = { userAgent: navigator.userAgent, platform: navigator.platform };
    localStorage.setItem('systemInfo', JSON.stringify(data));
    setInfo(JSON.parse(localStorage.getItem('systemInfo')));
  }, []);

  return (
    <footer className="bg-blue-900 p-6 text-center text-sm text-white">
      <p>© 2026 Раделицький. Резюме для лабораторних робіт.</p>
      {info && (
        <p className="mt-2 break-all text-xs text-blue-200">
          Платформа: {info.platform} · {info.userAgent}
        </p>
      )}
    </footer>
  );
}

export default Footer;
