import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

function readTheme() {
  try { return localStorage.getItem('theme') || 'light'; } catch { return 'light'; }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0f1115' : '#ffffff');
    try { localStorage.setItem('theme', theme); } catch { /* хранилище недоступно */ }
  }, [theme]);

  const dark = theme === 'dark';
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label="Тёмная тема"
      aria-pressed={dark}
      title={dark ? 'Светлая тема' : 'Тёмная тема'}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
