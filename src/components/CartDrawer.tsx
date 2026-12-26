import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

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
              background: 'rgba(12, 12, 12, 0.58)',
              backdropFilter: 'blur(4px)',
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
              background: 'var(--paper)',
              color: 'var(--ink)',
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
                padding: '20px 24px',
                borderBottom: '1px solid var(--line)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ShoppingBag size={18} />
                <span style={{ fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Tu Carrito ({pricing.totalItems})
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Cerrar carrito"
                style={{ background: 'none', border: 0, padding: 4 }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Bundle Promo Progress */}
            <div
              style={{
                background: 'var(--stone)',
                color: 'var(--paper)',
                padding: '12px 24px',
                fontSize: '0.78rem',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Sparkles size={15} color="#b89b6a" style={{ flexShrink: 0 }} />
              <span>{pricing.nextPromoHint}</span>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '64px 16px' }}>
                  <p style={{ color: 'var(--ink-muted)', marginBottom: 24 }}>
                    Tu carrito está vacío por ahora.
                  </p>
                  <Link to="/collections/all" onClick={closeDrawer} className="btn-primary">
                    Explorar colección
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: 16 }}>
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
                            paddingBottom: 16,
                            borderBottom: '1px solid var(--line)',
                          }}
                        >
                          <Link
                            to={`/products/${product.handle}`}
                            onClick={closeDrawer}
                            style={{
                              background: '#fff',
                              border: '1px solid var(--line)',
                              aspectRatio: '1 / 1.1',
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
                                  style={{ fontWeight: 700, fontSize: '0.84rem', textTransform: 'uppercase' }}
                                >
                                  {product.shortTitle}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.productId, item.size)}
                                  aria-label="Eliminar"
                                  style={{ background: 'none', border: 0, color: 'var(--ink-muted)', padding: 2 }}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                                Talla: <strong>{item.size}</strong> · S/. {(product.price * item.quantity).toFixed(2)}
                              </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
                              <div
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  border: '1px solid var(--line-strong)',
                                }}
                              >
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                                  style={{ background: 'none', border: 0, padding: '5px 9px' }}
                                >
                                  <Minus size={12} />
                                </button>
                                <span style={{ padding: '0 10px', fontSize: '0.82rem', fontWeight: 600 }}>
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                                  style={{ background: 'none', border: 0, padding: '5px 9px' }}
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
                  background: 'var(--paper-alt)',
                }}
              >
                {pricing.discount > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.82rem',
                      color: '#2b6e3f',
                      fontWeight: 600,
                      marginBottom: 8,
                    }}
                  >
                    <span>{pricing.promoLabel}</span>
                    <span>- S/. {pricing.discount.toFixed(2)}</span>
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: 16,
                  }}
                >
                  <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                    Total estimado
                  </span>
                  <div style={{ textAlign: 'right' }}>
                    {pricing.discount > 0 && (
                      <span
                        style={{
                          fontSize: '0.82rem',
                          color: 'var(--ink-muted)',
                          textDecoration: 'line-through',
                          marginRight: 8,
                        }}
                      >
                        S/. {pricing.subtotalRegular.toFixed(2)}
                      </span>
                    )}
                    <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                      S/. {pricing.finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: 10 }}>
                  <button type="button" onClick={goToCheckout} className="btn-primary" style={{ width: '100%' }}>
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
