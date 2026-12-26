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
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.article
      className="garment-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 900 }}
    >
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="garment-card-stage"
      >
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
              style={{
                background: 'var(--ink)',
                color: 'var(--paper)',
                fontSize: '0.66rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '4px 8px',
              }}
            >
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          <span
            style={{
              background: hovered ? 'var(--ink)' : 'rgba(244,241,237,0.85)',
              color: hovered ? 'var(--paper)' : 'var(--ink)',
              border: '1px solid var(--line)',
              fontSize: '0.64rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '3px 7px',
              transition: 'all 0.25s ease',
            }}
          >
            {hovered ? 'Vista 02' : 'Vista 01'}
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
          <span style={{ fontSize: '0.66rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', paddingLeft: 4, whiteSpace: 'nowrap' }}>
            + Talla
          </span>
          <div style={{ display: 'flex', gap: 4, flex: 1 }}>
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
      </motion.div>

      {/* Meta */}
      <Link
        to={`/products/${product.handle}`}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 12,
          paddingTop: 12,
        }}
      >
        <div>
          <h3
            style={{
              margin: 0,
              fontSize: '0.88rem',
              fontWeight: 700,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            {product.shortTitle}
            <ArrowUpRight
              size={14}
              style={{
                opacity: hovered ? 1 : 0,
                transform: hovered ? 'translate(0,0)' : 'translate(-4px,4px)',
                transition: 'all 0.25s ease',
              }}
            />
          </h3>
          <p style={{ margin: '3px 0 0', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            {product.subtitle} · {product.fit}
          </p>
        </div>

        <span style={{ fontWeight: 700, fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
          S/. {product.price.toFixed(2)}
        </span>
      </Link>
    </motion.article>
  );
};
