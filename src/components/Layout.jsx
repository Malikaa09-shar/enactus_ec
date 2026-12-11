import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => window.scrollTo({ top: 0, behavior: 'instant' }), [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">К содержимому</a>
      <Header />
      <main id="main-content"><Outlet /></main>
      <Footer />
    </>
  );
}
