import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Ruler, ShoppingBag, Sparkles, X, ZoomIn } from 'lucide-react';
import { PRODUCTS, SIZE_GUIDE } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { handle } = useParams<{ handle: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const product = PRODUCTS.find((p) => p.handle === handle) || PRODUCTS[0];
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L' | 'XL'>('M');
  const [qty, setQty] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setActiveImage(0);
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [handle]);

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleBuyNow = () => {
    addItem(product.id, selectedSize, qty);
    navigate('/checkout');
  };

  return (
    <div className="container-xl" style={{ paddingTop: 32, paddingBottom: 48 }}>
      {/* Breadcrumb */}
      <div
        className="font-mono"
        style={{
          fontSize: '0.72rem',
          color: 'var(--cream-muted)',
          marginBottom: 24,
          display: 'flex',
          gap: 8,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        <Link to="/">Inicio</Link>
        <span>/</span>
        <Link to="/collections/all">Catálogo</Link>
        <span>/</span>
        <span style={{ color: 'var(--cream)', fontWeight: 700 }}>{product.shortTitle}</span>
      </div>

      {/* Main Detail Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(28px, 5vw, 56px)',
          alignItems: 'start',
        }}
      >
        {/* Left: Interactive Garment Gallery */}
        <div>
          <div
            onMouseEnter={() => setZoomActive(true)}
            onMouseLeave={() => setZoomActive(false)}
            onMouseMove={handleMouseMove}
            style={{
              position: 'relative',
              background: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #ebe7e0 100%)',
              borderRadius: '24px',
              border: '1px solid rgba(241, 237, 228, 0.2)',
              aspectRatio: '1 / 1.08',
              overflow: 'hidden',
              cursor: zoomActive ? 'zoom-in' : 'default',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={product.images[activeImage]}
                src={product.images[activeImage]}
                alt={`${product.title} vista ${activeImage + 1}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  scale: zoomActive ? 1.75 : 1,
                }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  width: '100%',
                  height: '100%',
                  padding: 28,
                  objectFit: 'contain',
                  mixBlendMode: 'multiply',
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                }}
              />
            </AnimatePresence>

            {/* Zoom Hint */}
            <div
              className="font-mono"
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                background: 'rgba(16, 16, 18, 0.82)',
                color: '#f1ede4',
                borderRadius: '999px',
                padding: '6px 12px',
                fontSize: '0.64rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                pointerEvents: 'none',
              }}
            >
              <ZoomIn size={13} /> {zoomActive ? 'Inspeccionando' : 'Hover para zoom'}
            </div>

            {product.images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Imagen anterior"
                  onClick={() =>
                    setActiveImage((i) => (i - 1 + product.images.length) % product.images.length)
                  }
                  style={{
                    position: 'absolute',
                    left: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 42,
                    height: 42,
                    borderRadius: '999px',
                    background: 'rgba(16, 16, 18, 0.82)',
                    color: '#f1ede4',
                    border: '1px solid rgba(255,255,255,0.16)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Siguiente imagen"
                  onClick={() => setActiveImage((i) => (i + 1) % product.images.length)}
                  style={{
                    position: 'absolute',
                    right: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 42,
                    height: 42,
                    borderRadius: '999px',
                    background: 'rgba(16, 16, 18, 0.82)',
                    color: '#f1ede4',
                    border: '1px solid rgba(255,255,255,0.16)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
            {product.images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(idx)}
                style={{
                  width: 88,
                  height: 96,
                  borderRadius: '14px',
                  background: 'var(--studio-stage)',
                  border: activeImage === idx ? '2px solid var(--accent)' : '1px solid var(--line)',
                  padding: 6,
                  transition: 'border-color 0.2s ease',
                }}
              >
                <img
                  src={img}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Sticky Product Info */}
        <div style={{ position: 'sticky', top: 100 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span className="mova-pill">{product.fit} · {product.color}</span>
            {product.badge && <span className="mova-pill mova-pill-accent">{product.badge}</span>}
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(1.7rem, 3.2vw, 2.55rem)',
              lineHeight: 1.08,
              textTransform: 'uppercase',
              margin: '0 0 16px',
            }}
          >
            {product.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 18 }}>
            <span className="font-display" style={{ fontSize: '1.85rem', fontWeight: 700 }}>
              S/. {product.price.toFixed(2)}
            </span>
            <span
              className="font-mono"
              style={{
                fontSize: '0.74rem',
                fontWeight: 600,
                color: 'var(--success)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '5px 12px',
                borderRadius: '999px',
                background: 'rgba(52, 211, 153, 0.12)',
                border: '1px solid rgba(52, 211, 153, 0.3)',
              }}
            >
              <Sparkles size={13} /> 2× S/100 · 3× S/140
            </span>
          </div>

          <p style={{ fontSize: '0.94rem', color: 'var(--cream-muted)', lineHeight: 1.68, marginBottom: 26 }}>
            {product.description}
          </p>

          {/* Size Selector */}
          <div style={{ marginBottom: 22 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 10,
              }}
            >
              <span
                className="font-mono"
                style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}
              >
                Talla: {selectedSize}
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(true)}
                style={{
                  background: 'none',
                  border: 0,
                  fontSize: '0.78rem',
                  textDecoration: 'underline',
                  color: 'var(--cream-soft)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Ruler size={14} /> Guía de tallas
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className="font-mono"
                    style={{
                      position: 'relative',
                      padding: '13px 0',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      borderRadius: '999px',
                      border: active ? '1px solid var(--cream)' : '1px solid var(--line-strong)',
                      background: 'transparent',
                      color: active ? 'var(--ink-dark)' : 'var(--cream)',
                      zIndex: 1,
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeSizePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '999px',
                          background: 'var(--cream)',
                          zIndex: -1,
                        }}
                      />
                    )}
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div style={{ display: 'grid', gap: 12, marginBottom: 28 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid var(--line-strong)',
                  borderRadius: '999px',
                  background: 'var(--surface)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ background: 'none', border: 0, padding: '0 16px', height: '100%', color: 'var(--cream)' }}
                >
                  −
                </button>
                <span className="font-mono" style={{ padding: '0 8px', fontWeight: 700 }}>
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  style={{ background: 'none', border: 0, padding: '0 16px', height: '100%', color: 'var(--cream)' }}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => addItem(product.id, selectedSize, qty)}
                className="btn-accent"
                style={{ flex: 1 }}
              >
                <ShoppingBag size={16} /> Agregar al carrito
              </button>
            </div>

            <button type="button" onClick={handleBuyNow} className="btn-primary" style={{ width: '100%' }}>
              Comprar ahora
            </button>
          </div>

          {/* Accordions */}
          <div className="mova-panel" style={{ padding: '0 22px' }}>
            <details open style={{ borderBottom: '1px solid var(--line)', padding: '16px 0' }}>
              <summary
                className="font-mono"
                style={{
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                + Especificaciones de la prenda
              </summary>
              <ul style={{ margin: '12px 0 4px', paddingLeft: 18, fontSize: '0.88rem', color: 'var(--cream-muted)', lineHeight: 1.75 }}>
                <li>{product.fabric}</li>
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </details>

            <details style={{ padding: '16px 0' }}>
              <summary
                className="font-mono"
                style={{
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                + Envíos y contraentrega
              </summary>
              <p style={{ margin: '10px 0 0', fontSize: '0.88rem', color: 'var(--cream-muted)', lineHeight: 1.68 }}>
                Envíos a todo el Perú por agencia Shalom (24–72h). Contraentrega en Lima Metropolitana previa coordinación por WhatsApp.
              </p>
            </details>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section style={{ marginTop: 84, paddingTop: 44, borderTop: '1px solid var(--line)' }}>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.3rem, 2.3vw, 1.9rem)',
            textTransform: 'uppercase',
            marginBottom: 28,
          }}
        >
          También te puede interesar
        </h2>
        <div className="collection-grid">
          {related.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {showSizeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSizeGuide(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.72)',
              backdropFilter: 'blur(6px)',
              zIndex: 100,
              display: 'grid',
              placeItems: 'center',
              padding: 16,
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="mova-panel"
              style={{
                background: 'var(--surface-elevated)',
                maxWidth: 480,
                width: '100%',
                padding: 28,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.05rem', textTransform: 'uppercase' }}>
                  Guía de Tallas · Boxy
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide(false)}
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--line)',
                    borderRadius: '999px',
                    width: 34,
                    height: 34,
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--cream)',
                  }}
                >
                  <X size={16} />
                </button>
              </div>
              <table className="font-mono" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line-strong)', textAlign: 'left', color: 'var(--cream-muted)' }}>
                    <th style={{ padding: '10px 6px' }}>Talla</th>
                    <th style={{ padding: '10px 6px' }}>Ancho</th>
                    <th style={{ padding: '10px 6px' }}>Largo</th>
                    <th style={{ padding: '10px 6px' }}>Manga</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE.map((row) => (
                    <tr key={row.size} style={{ borderBottom: '1px solid var(--line)' }}>
                      <td style={{ padding: '11px 6px', fontWeight: 700, color: 'var(--accent-hover)' }}>{row.size}</td>
                      <td style={{ padding: '11px 6px' }}>{row.ancho}</td>
                      <td style={{ padding: '11px 6px' }}>{row.largo}</td>
                      <td style={{ padding: '11px 6px' }}>{row.manga}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: '0.78rem', color: 'var(--cream-muted)', marginTop: 14, marginBottom: 0 }}>
                Medidas aproximadas en plano (±1.5 cm). Fit amplio: elige tu talla habitual para un look boxy oversize.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
