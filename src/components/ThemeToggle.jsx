import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

function readTheme() {
  try { return localStorage.getItem('theme') || 'light'; } catch { return 'light'; }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* хранилище недоступно — просто не запоминаем */ }
  }, [theme]);

  const dark = theme === 'dark';
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      title={dark ? 'Светлая тема' : 'Тёмная тема'}
    >
      <span className={`theme-toggle-knob${dark ? ' is-dark' : ''}`}>{dark ? <Moon size={15} /> : <Sun size={15} />}</span>
    </button>
  );
}
