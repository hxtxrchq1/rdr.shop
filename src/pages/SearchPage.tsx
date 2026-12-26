import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="container-xl" style={{ paddingTop: 48, paddingBottom: 64, minHeight: '60vh' }}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ maxWidth: 680, marginBottom: 40 }}
      >
        <h1 className="font-display" style={{ margin: '0 0 18px', textTransform: 'uppercase', fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}>
          Buscar
        </h1>
        <div style={{ position: 'relative' }}>
          <Search
            size={18}
            style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-muted)' }}
          />
          <input
            type="search"
            autoFocus
            placeholder="Busca por nombre o color (ej. Travis, White, Heavyweight...)"
            className="field-input"
            style={{ paddingLeft: 42 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </motion.div>

      {results.length === 0 ? (
        <p style={{ color: 'var(--ink-muted)' }}>No encontramos prendas para “{query}”.</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '32px 24px',
          }}
        >
          {results.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  );
};
