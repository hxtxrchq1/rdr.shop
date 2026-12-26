import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const posts = [
    {
      date: 'Diciembre 2026',
      tag: 'Campaña',
      title: 'Castle Editorial: Everyday. Extraordinary.',
      img: '/images/castle-campaign.png',
      excerpt:
        'Nuestra primera campaña editorial captura el contraste entre arquitectura de piedra clásica y siluetas boxy oversize pensadas para la calle.',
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
        style={{ borderBottom: '1px solid var(--line)', paddingBottom: 20, marginBottom: 36 }}
      >
        <span style={{ fontSize: '0.74rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-muted)', fontWeight: 600 }}>
          Journal &amp; Campañas
        </span>
        <h1 className="font-display" style={{ margin: '6px 0 0', textTransform: 'uppercase', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
          Noticias &amp; Lookbook
        </h1>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: 32 }}>
        {posts.map((post, i) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ border: '1px solid var(--line)', background: 'var(--card-bg)', overflow: 'hidden' }}
          >
            <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6 }}
                src={post.img}
                alt={post.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ padding: 26 }}>
              <div style={{ fontSize: '0.74rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 8 }}>
                {post.tag} · {post.date}
              </div>
              <h2 className="font-display" style={{ fontSize: '1.35rem', textTransform: 'uppercase', margin: '0 0 12px' }}>
                {post.title}
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', lineHeight: 1.65, marginBottom: 20 }}>
                {post.excerpt}
              </p>
              <Link to="/collections/all" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Ver prendas del Drop <ArrowRight size={14} />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
