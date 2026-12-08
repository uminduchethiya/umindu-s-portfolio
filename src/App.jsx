import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './layouts/Layouts';
import Home from './pages/home';

const legacyToSection = {
  '/about': '#about',
  '/services': '#projects',
  '/contact': '#contact',
  '/careers': '#contact',
  '/case-studies': '#projects',
};

function LegacyRedirect() {
  const location = useLocation();
  const hash = legacyToSection[location.pathname] || '#hero';

  useEffect(() => {
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [hash, location.pathname]);

  return <Home />;
}

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<LegacyRedirect />} />
          <Route path="/services" element={<LegacyRedirect />} />
          <Route path="/contact" element={<LegacyRedirect />} />
          <Route path="/careers" element={<LegacyRedirect />} />
          <Route path="/case-studies" element={<LegacyRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;