import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND_NAME } from '../data/products';

export const BlogPage: React.FC = () => {
  const posts = [
    {
      date: 'Diciembre 2026',
      tag: 'Campaña',
      title: `Holiday Orbit: Always In Motion.`,
      img: '/images/castle-campaign.png',
      excerpt:
        `La nueva identidad ${BRAND_NAME} mezcla contraste nocturno, energía urbana y siluetas boxy oversize pensadas para moverse contigo.`,
    },
    {
      date: 'Diciembre 2026',
      tag: 'Lookbook',
      title: 'Drop 01: Algodón Heavyweight 250–260 GSM',
      img: '/images/lookbook-editorial.jpg',
      excerpt:
        'Cinco piezas esenciales en blanco, negro y gris cemento. Corte amplio, cuello rib de 3 cm y estampados de alta densidad.',
    },
  ];

  return (
    <div className="container-xl" style={{ paddingTop: 48, paddingBottom: 64 }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ borderBottom: '1px solid var(--line)', paddingBottom: 22, marginBottom: 36 }}
      >
        <span className="mova-pill mova-pill-accent" style={{ marginBottom: 12 }}>
          Journal &amp; Campañas
        </span>
        <h1
          className="font-display"
          style={{ margin: 0, textTransform: 'uppercase', fontSize: 'clamp(1.85rem, 3.8vw, 2.9rem)' }}
        >
          Noticias &amp; Lookbook
        </h1>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: 28 }}>
        {posts.map((post, i) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="mova-panel"
            style={{ overflow: 'hidden' }}
          >
            <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src={post.img}
                alt={post.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ padding: 26 }}>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-hover)',
                  marginBottom: 10,
                }}
              >
                {post.tag} · {post.date}
              </div>
              <h2
                className="font-display"
                style={{ fontSize: '1.2rem', textTransform: 'uppercase', margin: '0 0 12px', lineHeight: 1.25 }}
              >
                {post.title}
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--cream-muted)', lineHeight: 1.68, marginBottom: 22 }}>
                {post.excerpt}
              </p>
              <Link to="/collections/all" className="btn-outline" style={{ padding: '10px 18px', fontSize: '0.76rem' }}>
                Ver prendas del Drop <ArrowRight size={14} />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
