import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Reviews from './components/Reviews.jsx';
import ContactForm from './components/ContactForm.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [theme, setTheme] = useState('light');

  // ЛР4: день 07:00–21:00, інакше ніч
  useEffect(() => {
    const hour = new Date().getHours();
    setTheme(hour >= 7 && hour < 21 ? 'light' : 'dark');
  }, []);

  // Застосовуємо клас dark до <html>, щоб працювали dark:-класи Tailwind
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-100">
      <Header
        name="Раделицький В'ячеслав"
        role="Студент групи КБ-206, кібербезпека"
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 md:grid-cols-2">
        <About />
        <Experience />
        <Education />
        <Reviews />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
