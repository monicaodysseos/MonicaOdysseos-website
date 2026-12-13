import { useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './Home';
import Articles from './Articles';
import ArticleView from './ArticleView';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const prevPath = useRef(pathname);
  const isFirst = useRef(true);

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pathChanged = prevPath.current !== pathname;
    const first = isFirst.current;
    prevPath.current = pathname;
    isFirst.current = false;

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({
          behavior: !reduced && !first && !pathChanged ? 'smooth' : 'auto',
          block: 'start',
        });
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:slug" element={<ArticleView />} />
      </Routes>
    </BrowserRouter>
  );
}
