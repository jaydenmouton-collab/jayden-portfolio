import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Gallery from './pages/Gallery.jsx';
import LittleProjects from './pages/LittleProjects.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import { getCaseStudy } from './content/caseStudies/index.js';
import { isUnlocked, markUnlocked, openPinGate } from './lib/pinGate.js';
import { withPageStyle } from './lib/pageStyle.jsx';
import caseCss from './styles/case.css?inline';

// Blank paper page shown behind the PIN dialog for locked studies.
const LockedPage = withPageStyle(function LockedPage() {
  return <div style={{ minHeight: '100vh', background: '#FBFAF6' }} />;
}, caseCss, 'case');

// Pages use plain <a href="/..."> links (as in the designs). This turns
// same-site clicks into client-side navigation so pages switch instantly.
function useInternalLinks() {
  const navigate = useNavigate();
  useEffect(() => {
    function onClick(e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('/') || href.startsWith('//')) return;
      e.preventDefault();
      navigate(href);
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname]);
  // Page titles
  useEffect(() => {
    const name = 'Jayden Mouton';
    const study = pathname.startsWith('/work/') ? getCaseStudy(pathname.slice(6)) : null;
    const titles = { '/': name + ' · UX/UI Designer', '/gallery': 'Guest Gallery · ' + name, '/little-projects': 'Little projects · ' + name };
    document.title = study ? (study.title || study.card.name) + ' · ' + name : titles[pathname] || name;
  }, [pathname]);
  return null;
}

function CaseRoute() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const study = getCaseStudy(slug);
  const lockId = '/work/' + slug;
  const [, rerender] = useState(0);
  const open = !study || !study.pin || isUnlocked(lockId);

  // Locked studies opened straight from a URL ask for the PIN first.
  useEffect(() => {
    if (!study || open) return undefined;
    return openPinGate({
      pin: study.pin,
      onSuccess: () => { markUnlocked(lockId); rerender((n) => n + 1); },
      onCancel: () => navigate('/#work'),
    });
  }, [study, open, lockId, navigate]);

  if (!study) return <Navigate to="/#work" replace />;
  if (!open) return <LockedPage />;
  return <CaseStudy key={slug} study={study} />;
}

export default function App() {
  useInternalLinks();
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/little-projects" element={<LittleProjects />} />
        <Route path="/work/:slug" element={<CaseRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
