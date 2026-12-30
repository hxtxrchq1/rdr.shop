import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Mail, MessageCircle, Send } from 'lucide-react';
import { BRAND_LOGO_BG, BRAND_NAME, CONTACT_EMAIL, WHATSAPP_LABEL, WHATSAPP_URL } from '../data/products';

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="container-xl" style={{ paddingTop: 48, paddingBottom: 64, maxWidth: 980 }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ borderBottom: '1px solid var(--line)', paddingBottom: 22, marginBottom: 36 }}
      >
        <span className="mova-pill mova-pill-accent" style={{ marginBottom: 12 }}>
          Atención al cliente · {BRAND_NAME}
        </span>
        <h1
          className="font-display"
          style={{ margin: 0, textTransform: 'uppercase', fontSize: 'clamp(1.9rem, 3.8vw, 2.9rem)' }}
        >
          Contacto
        </h1>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 36 }}>
        <div>
          <p style={{ color: 'var(--cream-muted)', lineHeight: 1.72, marginBottom: 28 }}>
            ¿Tienes dudas sobre tallas, envíos por Shalom o coordinación de contraentrega en Lima? Escríbenos directo por WhatsApp o déjanos tu mensaje aquí.
          </p>

          <div style={{ display: 'grid', gap: 14 }}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mova-panel"
              style={{
                padding: 18,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                borderColor: 'rgba(200, 35, 44, 0.45)',
                background: 'linear-gradient(135deg, #1b1213 0%, #141416 100%)',
              }}
            >
              <img
                src={BRAND_LOGO_BG}
                alt={BRAND_NAME}
                style={{ width: 44, height: 44, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <MessageCircle size={15} color="#ff858c" /> WhatsApp Directo
                </div>
                <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--cream-muted)', marginTop: 3 }}>
                  {WHATSAPP_LABEL}
                </div>
              </div>
              <ArrowUpRight size={18} color="#ff858c" />
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mova-panel"
              style={{
                padding: 18,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'var(--surface-elevated)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <Mail size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Correo Electrónico</div>
                <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--cream-muted)', marginTop: 3 }}>
                  {CONTACT_EMAIL}
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="mova-panel" style={{ padding: 28 }}>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '24px 8px' }}>
              <Check size={34} style={{ color: 'var(--success)', marginBottom: 12 }} />
              <h2 className="font-display" style={{ margin: '0 0 8px', textTransform: 'uppercase', fontSize: '1.25rem' }}>
                Mensaje enviado
              </h2>
              <p style={{ color: 'var(--cream-muted)', margin: 0, lineHeight: 1.65 }}>
                Gracias, {form.name}. Hemos recibido tu consulta y te responderemos pronto.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
              <div>
                <label
                  className="font-mono"
                  style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, color: 'var(--cream-muted)' }}
                >
                  Nombre
                </label>
                <input
                  required
                  className="field-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label
                  className="font-mono"
                  style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, color: 'var(--cream-muted)' }}
                >
                  Correo electrónico
                </label>
                <input
                  required
                  type="email"
                  className="field-input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label
                  className="font-mono"
                  style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, color: 'var(--cream-muted)' }}
                >
                  Mensaje
                </label>
                <textarea
                  required
                  rows={5}
                  className="field-input"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-accent" style={{ marginTop: 4 }}>
                Enviar mensaje <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
