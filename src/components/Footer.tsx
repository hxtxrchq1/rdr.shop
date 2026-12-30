import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  BRAND_LOGO_BG,
  BRAND_LOGO_TRANSPARENT,
  BRAND_NAME,
  BRAND_TAGLINE,
  CONTACT_EMAIL,
  WHATSAPP_LABEL,
  WHATSAPP_URL,
} from '../data/products';

export const Footer: React.FC = () => {
  return (
    <>
      <footer
        style={{
          background: 'var(--bg-deep)',
          color: 'var(--cream)',
          borderTop: '1px solid var(--line)',
          padding: '72px 0 36px',
          marginTop: 96,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle decorative glow */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 680,
            height: 240,
            background: 'radial-gradient(ellipse at center, rgba(200, 35, 44, 0.14) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div className="container-xl" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 44,
              paddingBottom: 52,
              borderBottom: '1px solid var(--line)',
            }}
          >
            <div>
              <Link to="/" style={{ display: 'inline-block', marginBottom: 14 }}>
                <img
                  src={BRAND_LOGO_TRANSPARENT}
                  alt={BRAND_NAME}
                  style={{ height: 64, width: 'auto', objectFit: 'contain' }}
                />
              </Link>
              <p
                className="font-mono"
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--accent-hover)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  margin: '0 0 10px',
                  fontWeight: 600,
                }}
              >
                ✦ {BRAND_TAGLINE}
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--cream-muted)', lineHeight: 1.65, margin: 0 }}>
                Streetwear &amp; Polos Boxy Oversize en Perú. Algodón heavyweight diseñado para el movimiento diario.
              </p>
            </div>

            <div>
              <h3
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--cream)',
                  marginBottom: 16,
                  marginTop: 0,
                }}
              >
                Entregas &amp; Packs
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--cream-muted)', lineHeight: 1.65, margin: 0 }}>
                Envíos a todo el Perú vía agencia Shalom. Contraentrega en Lima Metropolitana previa coordinación.
              </p>
              <div
                className="mova-pill mova-pill-accent"
                style={{ marginTop: 14, fontSize: '0.66rem' }}
              >
                2× S/100 · 3× S/140
              </div>
            </div>

            <div>
              <h3
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--cream)',
                  marginBottom: 16,
                  marginTop: 0,
                }}
              >
                Navegación
              </h3>
              <div style={{ display: 'grid', gap: 11, fontSize: '0.88rem' }}>
                {[
                  { to: '/collections/all', label: 'Catálogo completo' },
                  { to: '/blogs/noticias', label: 'Noticias & Lookbook' },
                  { to: '/search', label: 'Buscar prendas' },
                  { to: '/pages/contact', label: 'Contacto' },
                  { to: '/cart', label: 'Carrito' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    style={{
                      color: 'var(--cream-soft)',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--cream)',
                  marginBottom: 16,
                  marginTop: 0,
                }}
              >
                Atención Directa
              </h3>
              <div style={{ display: 'grid', gap: 12, fontSize: '0.88rem' }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 14px',
                    borderRadius: '14px',
                    background: 'var(--surface)',
                    border: '1px solid var(--line-strong)',
                    color: 'var(--cream)',
                  }}
                >
                  <img
                    src={BRAND_LOGO_BG}
                    alt={BRAND_NAME}
                    style={{ width: 32, height: 32, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>WhatsApp MOVA</div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: '0.68rem',
                        color: 'var(--cream-muted)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {WHATSAPP_LABEL}
                    </div>
                  </div>
                  <ArrowUpRight size={15} />
                </a>

                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--cream-muted)' }}>
                  {CONTACT_EMAIL}
                </a>
                <Link to="/policies/privacy-policy" style={{ color: 'var(--cream-muted)', fontSize: '0.82rem' }}>
                  Política de privacidad
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              paddingTop: 26,
              fontSize: '0.78rem',
              color: 'var(--cream-muted)',
            }}
          >
            <span>© 2026 {BRAND_NAME} Todos los derechos reservados.</span>
            <span className="font-mono" style={{ fontSize: '0.72rem' }}>
              Lima, Perú · Drop 01 Holiday Orbit
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={`Escribir por WhatsApp a ${BRAND_NAME}`}
        style={{
          position: 'fixed',
          bottom: 22,
          right: 22,
          zIndex: 45,
          height: 54,
          padding: '0 18px',
          borderRadius: '999px',
          background: 'var(--accent)',
          color: '#fff',
          border: '1px solid rgba(255, 255, 255, 0.22)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: '0.04em',
          boxShadow: '0 12px 30px rgba(200, 35, 44, 0.48)',
          transition: 'transform 0.25s ease, background-color 0.25s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)';
          e.currentTarget.style.backgroundColor = '#e02d37';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.backgroundColor = '#c8232c';
        }}
      >
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>
    </>
  );
};
