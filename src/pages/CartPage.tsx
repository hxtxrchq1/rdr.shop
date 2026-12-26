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
        <h1 className="font-display" style={{ margin: 0, textTransform: 'uppercase', fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}>
          Carrito ({pricing.totalItems})
        </h1>
        <Link to="/collections/all" className="nav-link">
          Seguir comprando
        </Link>
      </motion.div>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '72px 16px', border: '1px solid var(--line)' }}>
          <p style={{ fontSize: '1.05rem', color: 'var(--ink-muted)', marginBottom: 24 }}>
            Aún no has agregado prendas a tu carrito.
          </p>
          <Link to="/collections/all" className="btn-primary">
            Explorar colección
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 40,
            alignItems: 'start',
          }}
        >
          {/* Items List */}
          <div>
            {items.map((item) => {
              const product = getProduct(item.productId);
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.size}`}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '100px 1fr auto',
                    gap: 20,
                    padding: '20px 0',
                    borderBottom: '1px solid var(--line)',
                    alignItems: 'center',
                  }}
                >
                  <Link
                    to={`/products/${product.handle}`}
                    style={{
                      background: '#fff',
                      border: '1px solid var(--line)',
                      aspectRatio: '1 / 1.1',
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
                      style={{ fontWeight: 700, fontSize: '0.95rem', textTransform: 'uppercase' }}
                    >
                      {product.title}
                    </Link>
                    <p style={{ margin: '4px 0 12px', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                      Talla: <strong>{item.size}</strong> · S/. {product.price.toFixed(2)} c/u
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ display: 'inline-flex', border: '1px solid var(--line-strong)' }}>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                          style={{ background: 'none', border: 0, padding: '6px 10px' }}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ padding: '6px 12px', fontSize: '0.85rem', fontWeight: 600 }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                          style={{ background: 'none', border: 0, padding: '6px 10px' }}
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
                          color: 'var(--ink-muted)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: '0.8rem',
                        }}
                      >
                        <Trash2 size={14} /> Quitar
                      </button>
                    </div>
                  </div>

                  <strong style={{ fontSize: '1rem' }}>
                    S/. {(product.price * item.quantity).toFixed(2)}
                  </strong>
                </div>
              );
            })}
          </div>

          {/* Summary Box */}
          <div style={{ border: '1px solid var(--ink)', padding: 28, background: 'var(--paper-alt)' }}>
            <h2
              className="font-display"
              style={{ margin: '0 0 18px', fontSize: '1.25rem', textTransform: 'uppercase' }}
            >
              Resumen del pedido
            </h2>

            <div
              style={{
                background: 'var(--stone)',
                color: 'var(--paper)',
                padding: '10px 14px',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 20,
              }}
            >
              <Sparkles size={14} color="#b89b6a" />
              <span>{pricing.nextPromoHint}</span>
            </div>

            <div style={{ display: 'grid', gap: 10, fontSize: '0.9rem', marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--ink-muted)' }}>Subtotal regular</span>
                <span>S/. {pricing.subtotalRegular.toFixed(2)}</span>
              </div>
              {pricing.discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2b6e3f', fontWeight: 600 }}>
                  <span>{pricing.promoLabel}</span>
                  <span>- S/. {pricing.discount.toFixed(2)}</span>
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: 14,
                  borderTop: '1px solid var(--line)',
                  fontSize: '1.2rem',
                  fontWeight: 800,
                }}
              >
                <span>Total</span>
                <span>S/. {pricing.finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <Link to="/checkout" className="btn-primary" style={{ width: '100%' }}>
              Ir al Checkout <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
