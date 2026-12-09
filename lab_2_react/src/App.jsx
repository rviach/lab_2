import Header from './components/Header.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div>
      <Header name="Раделицький" role="Студент групи КБ-206, кібербезпека" />
      <main>
        <Experience />
        <Education />
      </main>
      <Footer />
    </div>
  );
}

export default App;
