import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import type { TestState } from '../testState';
import { storage } from '../../lib/storage';

const THEME = 'yah-theme';

const fresh = { sec: 0, answers: {} as Record<string, number>, agreed: false, done: false };

export function RootLayout() {
  const { pathname } = useLocation();
  const [s, setS] = useState(fresh);

  const [theme, setTheme] = useState(() => storage.get<string>(THEME));

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Flip whatever is showing now (the system setting until the visitor picks one).
  const flipTheme = () => {
    const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const next = dark ? 'light' : 'dark';
    setTheme(next);
    storage.set(THEME, next);
  };

  const test: TestState = {
    ...s,
    set: (patch) => setS((p) => ({ ...p, ...patch })),
    finish: () => setS((p) => ({ ...p, done: true })),
    reset: () => setS(fresh),
  };

  return (
    <>
      <Outlet context={test} />
      <nav className="bar" aria-label="Site navigation">
        <NavLink className="chip" to="/" end>Home</NavLink>
        {s.done
          ? <NavLink className="chip" to="/results">Results</NavLink>
          : <NavLink className="chip" to="/test">Test{s.agreed && <small>{s.sec + 1}/4</small>}</NavLink>}
        <NavLink className="chip" to="/resources">Learn more</NavLink>
        <button type="button" className="theme" onClick={flipTheme} aria-label="Switch light or dark mode">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
          </svg>
        </button>
      </nav>
    </>
  );
}
