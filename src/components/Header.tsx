import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { BRAND_LOGO_TRANSPARENT, BRAND_NAME, WHATSAPP_URL } from '../data/products';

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
            background: 'var(--accent)',
            transformOrigin: '0% 50%',
            scaleX: smoothProgress,
            zIndex: 50,
          }}
        />

        <div className="announcement-bar">
          <span>✦</span>
          <span>2 polos por S/100 · 3 por S/140 · Envíos a todo el Perú por Shalom</span>
          <span>✦</span>
        </div>

        <header className="site-header-inner">
          <div
            className="container-xl"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              height: 68,
              gap: 16,
            }}
          >
            {/* Left Nav */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menú"
                style={{
                  display: 'none',
                  background: 'rgba(241, 237, 228, 0.08)',
                  border: '1px solid var(--line-strong)',
                  borderRadius: '999px',
                  width: 38,
                  height: 38,
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--cream)',
                }}
                className="mobile-menu-btn"
              >
                <Menu size={18} />
              </button>

              <div className="desktop-links" style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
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

            {/* Center Logo (fades in on scroll so it never duplicates the Hero logo) */}
            <Link
              to="/"
              aria-label={BRAND_NAME}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: overHero ? 0 : 1,
                pointerEvents: overHero ? 'none' : 'auto',
                transform: overHero ? 'translateY(-6px)' : 'translateY(0)',
                transition: 'opacity 0.3s ease, transform 0.3s ease',
              }}
            >
              <img
                src={BRAND_LOGO_TRANSPARENT}
                alt={BRAND_NAME}
                style={{
                  height: 'clamp(28px, 3.2vw, 36px)',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.45))',
                }}
              />
            </Link>

            {/* Right Actions */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 12,
              }}
            >
              <Link
                to="/search"
                aria-label="Buscar"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 14px',
                  borderRadius: '999px',
                  border: '1px solid var(--line)',
                  background: 'rgba(241, 237, 228, 0.04)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--cream-soft)',
                  transition: 'all 0.2s ease',
                }}
              >
                <Search size={15} />
                <span className="hide-sm">Buscar</span>
              </Link>

              <button
                type="button"
                onClick={openDrawer}
                style={{
                  background: 'var(--cream)',
                  color: 'var(--ink-dark)',
                  border: '1px solid var(--cream)',
                  borderRadius: '999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 14px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  transition: 'transform 0.2s ease',
                }}
              >
                <ShoppingBag size={15} />
                <span className="hide-sm">Carrito</span>
                <motion.span
                  key={pricing.totalItems}
                  initial={{ scale: 1.45 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 20,
                    height: 20,
                    padding: '0 6px',
                    borderRadius: '999px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    background: 'var(--accent)',
                    color: '#fff',
                  }}
                >
                  {pricing.totalItems}
                </motion.span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Drawer */}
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
                background: 'rgba(0,0,0,0.72)',
                backdropFilter: 'blur(6px)',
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
                width: 'min(86vw, 340px)',
                background: 'var(--bg)',
                color: 'var(--cream)',
                borderRight: '1px solid var(--line)',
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
                  <img
                    src={BRAND_LOGO_TRANSPARENT}
                    alt={BRAND_NAME}
                    style={{ height: 38, width: 'auto', objectFit: 'contain' }}
                  />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Cerrar menú"
                    style={{
                      background: 'var(--surface-elevated)',
                      border: '1px solid var(--line)',
                      borderRadius: '999px',
                      width: 36,
                      height: 36,
                      display: 'grid',
                      placeItems: 'center',
                      color: 'var(--cream)',
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div style={{ display: 'grid', gap: 10, marginTop: 28 }}>
                  {[
                    { to: '/', label: 'Inicio', idx: '01' },
                    { to: '/collections/all', label: 'Catálogo', idx: '02' },
                    { to: '/blogs/noticias', label: 'Lookbook & Noticias', idx: '03' },
                    { to: '/pages/contact', label: 'Contacto', idx: '04' },
                    { to: '/search', label: 'Buscar', idx: '05' },
                    { to: '/cart', label: 'Carrito', idx: '06' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        background: 'var(--surface)',
                        border: '1px solid var(--line)',
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                      }}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>
                        {item.idx}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 16, display: 'grid', gap: 10 }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-accent"
                  style={{ width: '100%', padding: '12px 18px', fontSize: '0.78rem' }}
                >
                  WhatsApp Directo ↗
                </a>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--cream-muted)', textAlign: 'center' }}>
                  {BRAND_NAME} · Lima, Perú
                </span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 860px) {
          .desktop-links { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
          .hide-sm { display: none; }
        }
      `}</style>
    </>
  );
};
