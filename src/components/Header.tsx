import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useCart } from '../context/CartContext';

export const Header: React.FC = () => {
  const { pricing, openDrawer } = useCart();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 220, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const overHero = isHome && !scrolled;

  return (
    <>
      <div
        className={`site-chrome ${overHero ? 'over-hero' : 'solid'}`}
        style={{
          position: isHome ? 'fixed' : 'sticky',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 40,
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: 'var(--gold)',
            transformOrigin: '0% 50%',
            scaleX: smoothProgress,
            zIndex: 50,
          }}
        />

        <div className="announcement-bar">
          2 polos por S/100 · 3 por S/140 · Envíos a todo el Perú por Shalom
        </div>

        <header className="site-header-inner">
          <div
            className="container-xl"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              height: 62,
            }}
          >
            <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menú"
                style={{
                  display: 'none',
                  background: 'none',
                  border: 0,
                  padding: 4,
                }}
                className="mobile-menu-btn"
              >
                <Menu size={22} />
              </button>

              <div className="desktop-links" style={{ display: 'flex', gap: 28 }}>
                <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Inicio
                </NavLink>
                <NavLink
                  to="/collections/all"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Catálogo
                </NavLink>
                <NavLink
                  to="/blogs/noticias"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Lookbook
                </NavLink>
                <NavLink
                  to="/pages/contact"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Contacto
                </NavLink>
              </div>
            </nav>

            <Link
              to="/"
              style={{
                textAlign: 'center',
                opacity: overHero ? 0 : 1,
                pointerEvents: overHero ? 'none' : 'auto',
                transition: 'opacity 0.3s ease',
              }}
            >
              <span className="rdrest-wordmark" style={{ fontSize: 'clamp(1.3rem, 2.3vw, 1.85rem)' }}>
                RDREST.
              </span>
            </Link>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 20,
              }}
            >
              <Link
                to="/search"
                aria-label="Buscar"
                className="nav-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Search size={16} />
                <span className="hide-sm">Buscar</span>
              </Link>

              <button
                type="button"
                onClick={openDrawer}
                className="nav-link"
                style={{
                  background: 'none',
                  border: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '4px 0',
                }}
              >
                <ShoppingBag size={16} />
                <span>Carrito</span>
                <motion.span
                  key={pricing.totalItems}
                  initial={{ scale: 1.4 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 20,
                    height: 20,
                    padding: '0 5px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    background: overHero ? '#fff' : 'var(--ink)',
                    color: overHero ? 'var(--ink)' : 'var(--paper)',
                  }}
                >
                  {pricing.totalItems}
                </motion.span>
              </button>
            </div>
          </div>
        </header>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.55)',
                zIndex: 60,
              }}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: 'min(85vw, 340px)',
                background: 'var(--paper)',
                color: 'var(--ink)',
                zIndex: 70,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: 20,
                    borderBottom: '1px solid var(--line)',
                  }}
                >
                  <span className="rdrest-wordmark" style={{ fontSize: '1.6rem' }}>
                    RDREST.
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    style={{ background: 'none', border: 0, padding: 4 }}
                  >
                    <X size={22} />
                  </button>
                </div>

                <div style={{ display: 'grid', gap: 18, marginTop: 28 }}>
                  {[
                    { to: '/', label: 'Inicio' },
                    { to: '/collections/all', label: 'Catálogo' },
                    { to: '/blogs/noticias', label: 'Lookbook & Noticias' },
                    { to: '/pages/contact', label: 'Contacto' },
                    { to: '/search', label: 'Buscar' },
                    { to: '/cart', label: 'Carrito' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      style={{
                        fontSize: '1.15rem',
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 16, fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                RDREST. · Lima, Perú
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 820px) {
          .desktop-links { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
          .hide-sm { display: none; }
        }
      `}</style>
    </>
  );
};
