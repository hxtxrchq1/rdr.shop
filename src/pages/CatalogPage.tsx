import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const CatalogPage: React.FC = () => {
  const [colorFilter, setColorFilter] = useState<'Todos' | 'Negro' | 'Blanco' | 'Gris'>('Todos');
  const [sortBy, setSortBy] = useState<'featured' | 'az' | 'za'>('featured');

  const filtered = useMemo(() => {
    const base =
      colorFilter === 'Todos'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.color === colorFilter);

    if (sortBy === 'az') base.sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === 'za') base.sort((a, b) => b.title.localeCompare(a.title));
    return base;
  }, [colorFilter, sortBy]);

  return (
    <div className="container-xl" style={{ paddingTop: 48, paddingBottom: 40 }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          borderBottom: '1px solid var(--line)',
          paddingBottom: 24,
          marginBottom: 28,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 16,
        }}
      >
        <div>
          <span className="mova-pill mova-pill-accent" style={{ marginBottom: 12 }}>
            Drop 01 · 2×S/100 · 3×S/140
          </span>
          <h1
            className="font-display"
            style={{
              margin: 0,
              fontSize: 'clamp(1.85rem, 3.8vw, 3rem)',
              textTransform: 'uppercase',
            }}
          >
            Catálogo Completo
          </h1>
        </div>

        <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--cream-muted)' }}>
          {filtered.length} {filtered.length === 1 ? 'prenda' : 'prendas'}
        </span>
      </motion.div>

      {/* Filter & Sort bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          marginBottom: 32,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {(['Todos', 'Negro', 'Blanco', 'Gris'] as const).map((color) => {
            const active = colorFilter === color;
            return (
              <button
                key={color}
                type="button"
                onClick={() => setColorFilter(color)}
                className="font-mono"
                style={{
                  padding: '9px 18px',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  borderRadius: '999px',
                  border: active ? '1px solid var(--accent)' : '1px solid var(--line-strong)',
                  background: active ? 'var(--accent)' : 'var(--surface)',
                  color: active ? '#fff' : 'var(--cream-soft)',
                  transition: 'all 0.2s ease',
                }}
              >
                {color}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <label
            htmlFor="sort-select"
            className="font-mono"
            style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--cream-muted)' }}
          >
            Ordenar:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'az' | 'za')}
            className="field-input"
            style={{ width: 'auto', padding: '9px 14px', fontSize: '0.82rem', borderRadius: '999px' }}
          >
            <option value="featured">Destacados</option>
            <option value="az">Nombre: A–Z</option>
            <option value="za">Nombre: Z–A</option>
          </select>
        </div>
      </div>

      <div className="collection-grid">
        {filtered.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </div>
  );
};
