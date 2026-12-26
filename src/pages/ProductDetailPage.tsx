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

  // Interactive zoom lens state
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
        style={{
          fontSize: '0.78rem',
          color: 'var(--ink-muted)',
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
        <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{product.shortTitle}</span>
      </div>

      {/* Main Detail Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(28px, 5vw, 64px)',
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
              background: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #eae5de 100%)',
              border: '1px solid var(--line)',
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
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                background: 'rgba(244,241,237,0.88)',
                border: '1px solid var(--line)',
                padding: '5px 10px',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                pointerEvents: 'none',
              }}
            >
              <ZoomIn size={13} /> {zoomActive ? 'Inspeccionando' : 'Pasa el mouse para zoom'}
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
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 40,
                    height: 40,
                    background: 'rgba(255,255,255,0.88)',
                    border: '1px solid var(--line)',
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
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 40,
                    height: 40,
                    background: 'rgba(255,255,255,0.88)',
                    border: '1px solid var(--line)',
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
                  background: '#fff',
                  border: activeImage === idx ? '2px solid var(--ink)' : '1px solid var(--line)',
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
        <div style={{ position: 'sticky', top: 90 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
              }}
            >
              {product.fit} · {product.color}
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
              lineHeight: 1.02,
              textTransform: 'uppercase',
              letterSpacing: '-0.04em',
              margin: '0 0 14px',
            }}
          >
            {product.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 14 }}>
            <span style={{ fontSize: '1.85rem', fontWeight: 800 }}>
              S/. {product.price.toFixed(2)}
            </span>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                color: '#2b6e3f',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Sparkles size={13} /> 2× S/100 · 3× S/140
            </span>
          </div>

          <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)', lineHeight: 1.65, marginBottom: 24 }}>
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
              <span style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Talla: {selectedSize}
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(true)}
                style={{
                  background: 'none',
                  border: 0,
                  fontSize: '0.76rem',
                  textDecoration: 'underline',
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
                    style={{
                      position: 'relative',
                      padding: '13px 0',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      border: '1px solid var(--ink)',
                      background: 'transparent',
                      color: active ? 'var(--paper)' : 'var(--ink)',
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
                          background: 'var(--ink)',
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
                  border: '1px solid var(--ink)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ background: 'none', border: 0, padding: '0 14px', height: '100%' }}
                >
                  −
                </button>
                <span style={{ padding: '0 10px', fontWeight: 700 }}>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  style={{ background: 'none', border: 0, padding: '0 14px', height: '100%' }}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => addItem(product.id, selectedSize, qty)}
                className="btn-primary"
                style={{ flex: 1 }}
              >
                <ShoppingBag size={16} /> Agregar al carrito
              </button>
            </div>

            <button type="button" onClick={handleBuyNow} className="btn-outline" style={{ width: '100%' }}>
              Comprar ahora
            </button>
          </div>

          {/* Accordions */}
          <div style={{ borderTop: '1px solid var(--line)' }}>
            <details open style={{ borderBottom: '1px solid var(--line)', padding: '14px 0' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.84rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Especificaciones de la prenda
              </summary>
              <ul style={{ margin: '12px 0 4px', paddingLeft: 18, fontSize: '0.86rem', color: 'var(--ink-muted)', lineHeight: 1.7 }}>
                <li>{product.fabric}</li>
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </details>

            <details style={{ borderBottom: '1px solid var(--line)', padding: '14px 0' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.84rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Envíos y contraentrega
              </summary>
              <p style={{ margin: '10px 0 0', fontSize: '0.86rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>
                Envíos a todo el Perú por agencia Shalom (24–72h). Contraentrega en Lima Metropolitana previa coordinación por WhatsApp.
              </p>
            </details>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section style={{ marginTop: 80, paddingTop: 40, borderTop: '1px solid var(--line)' }}>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.4rem, 2.4vw, 2rem)',
            textTransform: 'uppercase',
            marginBottom: 28,
          }}
        >
          También te puede interesar
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 24,
          }}
        >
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
              background: 'rgba(12,12,12,0.6)',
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
              style={{
                background: 'var(--paper)',
                border: '1px solid var(--ink)',
                maxWidth: 480,
                width: '100%',
                padding: 28,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <h3 className="font-display" style={{ margin: 0, textTransform: 'uppercase' }}>
                  Guía de Tallas · Boxy Oversize
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide(false)}
                  style={{ background: 'none', border: 0, padding: 4 }}
                >
                  <X size={20} />
                </button>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--ink)', textAlign: 'left' }}>
                    <th style={{ padding: '10px 6px' }}>Talla</th>
                    <th style={{ padding: '10px 6px' }}>Ancho (pecho)</th>
                    <th style={{ padding: '10px 6px' }}>Largo</th>
                    <th style={{ padding: '10px 6px' }}>Manga</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE.map((row) => (
                    <tr key={row.size} style={{ borderBottom: '1px solid var(--line)' }}>
                      <td style={{ padding: '10px 6px', fontWeight: 700 }}>{row.size}</td>
                      <td style={{ padding: '10px 6px' }}>{row.ancho}</td>
                      <td style={{ padding: '10px 6px' }}>{row.largo}</td>
                      <td style={{ padding: '10px 6px' }}>{row.manga}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 14, marginBottom: 0 }}>
                Medidas aproximadas en plano (±1.5 cm). Fit amplio: elige tu talla habitual para un look boxy oversize.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
