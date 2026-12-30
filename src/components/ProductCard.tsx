import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      className="garment-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="garment-card-stage">
        {/* Top badges */}
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            right: 10,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        >
          {product.badge ? (
            <span
              className="font-mono"
              style={{
                background: 'var(--accent)',
                color: '#fff',
                fontSize: '0.62rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '5px 10px',
                borderRadius: '999px',
              }}
            >
              {product.badge}
            </span>
          ) : (
            <span
              className="font-mono"
              style={{
                background: 'rgba(16, 16, 18, 0.08)',
                color: '#18181b',
                fontSize: '0.62rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                padding: '5px 9px',
                borderRadius: '999px',
              }}
            >
              #{indexLabel}
            </span>
          )}

          <span
            className="font-mono"
            style={{
              background: hovered ? '#101012' : 'rgba(16, 16, 18, 0.72)',
              color: '#f1ede4',
              fontSize: '0.6rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '4px 9px',
              borderRadius: '999px',
              transition: 'all 0.25s ease',
            }}
          >
            {hovered ? '02 / DETALLE' : '01 / FIT'}
          </span>
        </div>

        <Link
          to={`/products/${product.handle}`}
          style={{ position: 'absolute', inset: 0, display: 'block' }}
          aria-label={product.title}
        >
          <div className="garment-img-layer garment-img-front">
            <img src={product.images[0]} alt={`${product.title} — Vista frontal`} loading="lazy" />
          </div>
          {product.images[1] && (
            <div className="garment-img-layer garment-img-back">
              <img src={product.images[1]} alt={`${product.title} — Vista detalle`} loading="lazy" />
            </div>
          )}
        </Link>

        {/* Quick Add Size Bar on Hover */}
        <div className="garment-quick-add">
          <span
            className="font-mono"
            style={{
              fontSize: '0.62rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--cream-muted)',
              whiteSpace: 'nowrap',
            }}
          >
            + Talla
          </span>
          <div style={{ display: 'flex', gap: 5, flex: 1 }}>
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                className="quick-size-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addItem(product.id, size, 1);
                }}
                title={`Agregar talla ${size} al carrito`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Meta */}
      <Link
        to={`/products/${product.handle}`}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 12,
          padding: '16px 6px 2px',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <h3
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: '0.84rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--cream)',
            }}
          >
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {product.shortTitle}
            </span>
            <ArrowUpRight
              size={14}
              style={{
                flexShrink: 0,
                color: hovered ? 'var(--accent-hover)' : 'var(--cream-muted)',
                transform: hovered ? 'translate(2px, -2px)' : 'translate(0, 0)',
                transition: 'all 0.25s ease',
              }}
            />
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                background: product.colorHex,
                border: '1px solid rgba(241, 237, 228, 0.35)',
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: '0.76rem', color: 'var(--cream-muted)' }}>
              {product.subtitle} · {product.fit}
            </span>
          </div>
        </div>

        <span
          className="font-mono"
          style={{
            fontWeight: 700,
            fontSize: '0.88rem',
            whiteSpace: 'nowrap',
            color: 'var(--cream)',
            paddingTop: 2,
          }}
        >
          S/{product.price}
        </span>
      </Link>
    </motion.article>
  );
};
