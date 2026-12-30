import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BRAND_LOGO_TRANSPARENT, BRAND_NAME } from '../data/products';

export const CartDrawer: React.FC = () => {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, pricing, getProduct } =
    useCart();
  const navigate = useNavigate();

  const goToCheckout = () => {
    closeDrawer();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.72)',
              backdropFilter: 'blur(6px)',
              zIndex: 80,
            }}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: 'min(100vw, 440px)',
              background: 'var(--bg)',
              color: 'var(--cream)',
              zIndex: 90,
              display: 'flex',
              flexDirection: 'column',
              borderLeft: '1px solid var(--line)',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '18px 24px',
                borderBottom: '1px solid var(--line)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img
                  src={BRAND_LOGO_TRANSPARENT}
                  alt={BRAND_NAME}
                  style={{ height: 34, width: 'auto', objectFit: 'contain' }}
                />
                <span
                  className="font-mono"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--cream-soft)',
                  }}
                >
                  Carrito ({pricing.totalItems})
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Cerrar carrito"
                style={{
                  background: 'var(--surface-elevated)',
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

            {/* Bundle Promo Progress */}
            <div
              style={{
                background: 'var(--accent-soft)',
                borderBottom: '1px solid rgba(200, 35, 44, 0.35)',
                color: '#ffd0d3',
                padding: '11px 24px',
                fontSize: '0.78rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Sparkles size={15} color="#ff858c" style={{ flexShrink: 0 }} />
              <span>{pricing.nextPromoHint}</span>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '68px 16px' }}>
                  <p style={{ color: 'var(--cream-muted)', marginBottom: 24 }}>
                    Tu carrito está vacío por ahora.
                  </p>
                  <Link to="/collections/all" onClick={closeDrawer} className="btn-primary">
                    Explorar colección
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: 14 }}>
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const product = getProduct(item.productId);
                      if (!product) return null;
                      return (
                        <motion.div
                          key={`${item.productId}-${item.size}`}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40 }}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '84px 1fr',
                            gap: 14,
                            padding: 12,
                            borderRadius: '16px',
                            background: 'var(--surface)',
                            border: '1px solid var(--line)',
                          }}
                        >
                          <Link
                            to={`/products/${product.handle}`}
                            onClick={closeDrawer}
                            style={{
                              background: 'var(--studio-stage)',
                              borderRadius: '12px',
                              aspectRatio: '1 / 1.08',
                              padding: 6,
                              display: 'grid',
                              placeItems: 'center',
                            }}
                          >
                            <img
                              src={product.images[0]}
                              alt={product.title}
                              style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
                            />
                          </Link>

                          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                                <Link
                                  to={`/products/${product.handle}`}
                                  onClick={closeDrawer}
                                  style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 600,
                                    fontSize: '0.78rem',
                                    textTransform: 'uppercase',
                                    lineHeight: 1.25,
                                  }}
                                >
                                  {product.shortTitle}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.productId, item.size)}
                                  aria-label="Eliminar"
                                  style={{
                                    background: 'none',
                                    border: 0,
                                    color: 'var(--cream-muted)',
                                    padding: 2,
                                  }}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                              <div
                                className="font-mono"
                                style={{ fontSize: '0.72rem', color: 'var(--cream-muted)', marginTop: 4 }}
                              >
                                Talla: <strong style={{ color: 'var(--cream)' }}>{item.size}</strong> · S/.{' '}
                                {(product.price * item.quantity).toFixed(2)}
                              </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
                              <div
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  border: '1px solid var(--line-strong)',
                                  borderRadius: '999px',
                                  background: 'var(--bg)',
                                  overflow: 'hidden',
                                }}
                              >
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                                  style={{ background: 'none', border: 0, padding: '6px 10px', color: 'var(--cream)' }}
                                >
                                  <Minus size={12} />
                                </button>
                                <span
                                  className="font-mono"
                                  style={{ padding: '0 8px', fontSize: '0.78rem', fontWeight: 700 }}
                                >
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                                  style={{ background: 'none', border: 0, padding: '6px 10px', color: 'var(--cream)' }}
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer totals */}
            {items.length > 0 && (
              <div
                style={{
                  padding: '20px 24px 24px',
                  borderTop: '1px solid var(--line)',
                  background: 'var(--surface)',
                }}
              >
                {pricing.discount > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.8rem',
                      color: 'var(--success)',
                      fontWeight: 600,
                      marginBottom: 8,
                    }}
                  >
                    <span>{pricing.promoLabel}</span>
                    <span className="font-mono">- S/. {pricing.discount.toFixed(2)}</span>
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: 18,
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.76rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'var(--cream-muted)',
                    }}
                  >
                    Total estimado
                  </span>
                  <div style={{ textAlign: 'right' }}>
                    {pricing.discount > 0 && (
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.78rem',
                          color: 'var(--cream-muted)',
                          textDecoration: 'line-through',
                          marginRight: 8,
                        }}
                      >
                        S/. {pricing.subtotalRegular.toFixed(2)}
                      </span>
                    )}
                    <span className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                      S/. {pricing.finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: 10 }}>
                  <button type="button" onClick={goToCheckout} className="btn-accent" style={{ width: '100%' }}>
                    Finalizar compra <ArrowRight size={15} />
                  </button>
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="btn-outline"
                    style={{ width: '100%', padding: '11px 20px' }}
                  >
                    Ver carrito completo
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
