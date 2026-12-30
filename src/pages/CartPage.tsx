import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartPage: React.FC = () => {
  const { items, updateQuantity, removeItem, pricing, getProduct } = useCart();

  return (
    <div className="container-xl" style={{ paddingTop: 48, paddingBottom: 64, minHeight: '60vh' }}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          borderBottom: '1px solid var(--line)',
          paddingBottom: 20,
          marginBottom: 32,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 12,
        }}
      >
        <h1
          className="font-display"
          style={{ margin: 0, textTransform: 'uppercase', fontSize: 'clamp(1.75rem, 3.4vw, 2.7rem)' }}
        >
          Carrito ({pricing.totalItems})
        </h1>
        <Link to="/collections/all" className="nav-link">
          Seguir comprando
        </Link>
      </motion.div>

      {items.length === 0 ? (
        <div
          className="mova-panel"
          style={{ textAlign: 'center', padding: '72px 16px' }}
        >
          <p style={{ fontSize: '1.05rem', color: 'var(--cream-muted)', marginBottom: 24 }}>
            Aún no has agregado prendas a tu carrito.
          </p>
          <Link to="/collections/all" className="btn-accent">
            Explorar colección
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 36,
            alignItems: 'start',
          }}
        >
          {/* Items List */}
          <div style={{ display: 'grid', gap: 14 }}>
            {items.map((item) => {
              const product = getProduct(item.productId);
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="mova-panel"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '100px 1fr auto',
                    gap: 18,
                    padding: 16,
                    alignItems: 'center',
                  }}
                >
                  <Link
                    to={`/products/${product.handle}`}
                    style={{
                      background: 'var(--studio-stage)',
                      borderRadius: '14px',
                      aspectRatio: '1 / 1.08',
                      padding: 8,
                    }}
                  >
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
                    />
                  </Link>

                  <div>
                    <Link
                      to={`/products/${product.handle}`}
                      className="font-display"
                      style={{ fontWeight: 600, fontSize: '0.88rem', textTransform: 'uppercase' }}
                    >
                      {product.title}
                    </Link>
                    <p
                      className="font-mono"
                      style={{ margin: '6px 0 12px', fontSize: '0.76rem', color: 'var(--cream-muted)' }}
                    >
                      Talla: <strong style={{ color: 'var(--cream)' }}>{item.size}</strong> · S/. {product.price.toFixed(2)} c/u
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          border: '1px solid var(--line-strong)',
                          borderRadius: '999px',
                          background: 'var(--bg)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                          style={{ background: 'none', border: 0, padding: '6px 12px', color: 'var(--cream)' }}
                        >
                          <Minus size={13} />
                        </button>
                        <span className="font-mono" style={{ padding: '6px 10px', fontSize: '0.82rem', fontWeight: 700 }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                          style={{ background: 'none', border: 0, padding: '6px 12px', color: 'var(--cream)' }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size)}
                        style={{
                          background: 'none',
                          border: 0,
                          color: 'var(--cream-muted)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          fontSize: '0.8rem',
                        }}
                      >
                        <Trash2 size={14} /> Quitar
                      </button>
                    </div>
                  </div>

                  <strong className="font-mono" style={{ fontSize: '0.96rem' }}>
                    S/. {(product.price * item.quantity).toFixed(2)}
                  </strong>
                </div>
              );
            })}
          </div>

          {/* Summary Box */}
          <div className="mova-panel" style={{ padding: 28, background: 'var(--surface)' }}>
            <h2
              className="font-display"
              style={{ margin: '0 0 18px', fontSize: '1.1rem', textTransform: 'uppercase' }}
            >
              Resumen del pedido
            </h2>

            <div
              style={{
                background: 'var(--accent-soft)',
                border: '1px solid rgba(200, 35, 44, 0.35)',
                borderRadius: '14px',
                color: '#ffd0d3',
                padding: '11px 14px',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 22,
              }}
            >
              <Sparkles size={14} color="#ff858c" style={{ flexShrink: 0 }} />
              <span>{pricing.nextPromoHint}</span>
            </div>

            <div style={{ display: 'grid', gap: 10, fontSize: '0.9rem', marginBottom: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--cream-muted)' }}>Subtotal regular</span>
                <span className="font-mono">S/. {pricing.subtotalRegular.toFixed(2)}</span>
              </div>
              {pricing.discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)', fontWeight: 600 }}>
                  <span>{pricing.promoLabel}</span>
                  <span className="font-mono">- S/. {pricing.discount.toFixed(2)}</span>
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  paddingTop: 14,
                  marginTop: 4,
                  borderTop: '1px solid var(--line)',
                }}
              >
                <span style={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.82rem' }}>Total</span>
                <span className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                  S/. {pricing.finalTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <Link to="/checkout" className="btn-accent" style={{ width: '100%' }}>
              Ir al Checkout <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
