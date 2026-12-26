import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL, CONTACT_EMAIL } from '../data/products';

export const Footer: React.FC = () => {
  return (
    <>
      <footer
        style={{
          background: 'var(--stone)',
          color: 'var(--paper)',
          borderTop: '1px solid var(--line)',
          padding: '64px 0 32px',
          marginTop: 80,
        }}
      >
        <div className="container-xl">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 40,
              paddingBottom: 48,
              borderBottom: '1px solid rgba(244, 241, 237, 0.14)',
            }}
          >
            <div>
              <span className="rdrest-wordmark" style={{ fontSize: '2.2rem', color: '#fff' }}>
                RDREST.
              </span>
              <p
                className="font-serif-italic"
                style={{ fontSize: '1.35rem', color: 'var(--gold)', marginTop: 10, marginBottom: 12 }}
              >
                Everyday. Extraordinary.
              </p>
              <p style={{ fontSize: '0.88rem', color: 'rgba(244,241,237,0.72)', lineHeight: 1.65 }}>
                Streetwear &amp; Polos Oversize en Perú. Algodón heavyweight diseñado para el uso diario con presencia editorial.
              </p>
            </div>

            <div>
              <h3
                style={{
                  fontSize: '0.76rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  marginBottom: 16,
                }}
              >
                Entregas &amp; Promos
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'rgba(244,241,237,0.82)', lineHeight: 1.65 }}>
                Envíos a todo el Perú por Shalom. Contraentrega en Lima previa coordinación.
              </p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(244,241,237,0.65)', marginTop: 12 }}>
                Promo activa: <strong>2 polos por S/100</strong> · <strong>3 por S/140</strong>
              </p>
            </div>

            <div>
              <h3
                style={{
                  fontSize: '0.76rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  marginBottom: 16,
                }}
              >
                Navegación
              </h3>
              <div style={{ display: 'grid', gap: 10, fontSize: '0.88rem' }}>
                <Link to="/collections/all" style={{ color: 'rgba(244,241,237,0.85)' }}>
                  Catálogo completo
                </Link>
                <Link to="/blogs/noticias" style={{ color: 'rgba(244,241,237,0.85)' }}>
                  Noticias &amp; Lookbook
                </Link>
                <Link to="/search" style={{ color: 'rgba(244,241,237,0.85)' }}>
                  Buscar prendas
                </Link>
                <Link to="/pages/contact" style={{ color: 'rgba(244,241,237,0.85)' }}>
                  Contacto
                </Link>
                <Link to="/cart" style={{ color: 'rgba(244,241,237,0.85)' }}>
                  Carrito
                </Link>
              </div>
            </div>

            <div>
              <h3
                style={{
                  fontSize: '0.76rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  marginBottom: 16,
                }}
              >
                Atención Directa
              </h3>
              <div style={{ display: 'grid', gap: 10, fontSize: '0.88rem' }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'rgba(244,241,237,0.85)' }}
                >
                  WhatsApp: +51 925 929 835 ↗
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'rgba(244,241,237,0.75)' }}>
                  {CONTACT_EMAIL}
                </a>
                <Link to="/policies/privacy-policy" style={{ color: 'rgba(244,241,237,0.7)' }}>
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
              paddingTop: 24,
              fontSize: '0.78rem',
              color: 'rgba(244,241,237,0.55)',
            }}
          >
            <span>© 2026 RDREST. Todos los derechos reservados.</span>
            <span>Lima, Perú · Streetwear Editorial</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp a RDREST."
        style={{
          position: 'fixed',
          bottom: 22,
          right: 22,
          zIndex: 45,
          width: 54,
          height: 54,
          borderRadius: '50%',
          background: 'var(--ink)',
          color: 'var(--paper)',
          border: '1px solid rgba(244,241,237,0.25)',
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 10px 28px rgba(0,0,0,0.28)',
          transition: 'transform 0.25s ease, background-color 0.25s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
        }}
      >
        <MessageCircle size={24} />
      </a>
    </>
  );
};
