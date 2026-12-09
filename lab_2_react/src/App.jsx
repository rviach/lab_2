import Header from './components/Header.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-100">
      <Header name="Раделицький" role="Студент групи КБ-206, кібербезпека" />
      <main className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
        <Experience />
        <Education />
      </main>
      <Footer />
    </div>
  );
}

export default App;
