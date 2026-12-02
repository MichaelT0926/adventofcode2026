import './App.css';
import HomePage from './assets/pages/HomePage';
import Day1 from './assets/pages/Day1';
import Day2 from './assets/pages/Day2';
import {BrowserRouter, Routes, Link, Route} from 'react-router-dom';
import { useEffect, useState } from 'react';

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | {" "}
        <Link to="/day1">Day 1</Link> |{" "}
        <Link to="/day2">Day 2</Link> | {" "}
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          onClick={() => setTheme(currentTheme => currentTheme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/day1" element={<Day1 />} />
        <Route path='/day2' element={<Day2 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
