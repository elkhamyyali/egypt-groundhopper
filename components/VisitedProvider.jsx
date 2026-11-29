'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const KEY = 'egypt-groundhopper:v1';
const Ctx = createContext(null);

function clean(list) {
  if (!Array.isArray(list)) return [];
  return Array.from(new Set(list.filter((s) => typeof s === 'string' && s.length < 80)));
}

export function VisitedProvider({ children }) {
  const [visited, setVisited] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setVisited(clean(JSON.parse(raw)));
    } catch {
      /* storage blocked: the app still works for this session */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(visited));
    } catch {
      /* ignore quota errors */
    }
  }, [visited, ready]);

  useEffect(() => {
    function onStorage(e) {
      if (e.key !== KEY || !e.newValue) return;
      try {
        setVisited(clean(JSON.parse(e.newValue)));
      } catch {
        /* ignore */
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = useCallback((slug) => {
    setVisited((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]));
  }, []);

  const addMany = useCallback((slugs) => {
    setVisited((list) => clean([...list, ...slugs]));
  }, []);

  const clear = useCallback(() => setVisited([]), []);

  const value = useMemo(
    () => ({ visited, ready, toggle, addMany, clear, count: visited.length }),
    [visited, ready, toggle, addMany, clear]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useVisited() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useVisited must be used inside VisitedProvider');
  return ctx;
}
