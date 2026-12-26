import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Mail, MessageCircle, Send } from 'lucide-react';
import { CONTACT_EMAIL, WHATSAPP_URL } from '../data/products';

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="container-xl" style={{ paddingTop: 48, paddingBottom: 64, maxWidth: 960 }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ borderBottom: '1px solid var(--line)', paddingBottom: 20, marginBottom: 36 }}
      >
        <span style={{ fontSize: '0.74rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-muted)', fontWeight: 600 }}>
          Atención al cliente
        </span>
        <h1 className="font-display" style={{ margin: '6px 0 0', textTransform: 'uppercase', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
          Contacto
        </h1>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40 }}>
        <div>
          <p style={{ color: 'var(--ink-muted)', lineHeight: 1.7, marginBottom: 28 }}>
            ¿Tienes dudas sobre tallas, envíos por Shalom o coordinación de contraentrega en Lima? Escríbenos directamente y te responderemos a la brevedad.
          </p>

          <div style={{ display: 'grid', gap: 16 }}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                border: '1px solid var(--ink)',
                padding: 18,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                background: 'var(--card-bg)',
              }}
            >
              <MessageCircle size={22} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', textTransform: 'uppercase' }}>WhatsApp Directo</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>+51 925 929 835</div>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              style={{
                border: '1px solid var(--line-strong)',
                padding: 18,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <Mail size={22} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', textTransform: 'uppercase' }}>Correo Electrónico</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{CONTACT_EMAIL}</div>
              </div>
            </a>
          </div>
        </div>

        <div>
          {sent ? (
            <div style={{ border: '1px solid var(--ink)', padding: 32, background: 'var(--paper-alt)' }}>
              <Check size={28} style={{ color: '#2b6e3f', marginBottom: 10 }} />
              <h2 className="font-display" style={{ margin: '0 0 8px', textTransform: 'uppercase' }}>
                Mensaje enviado
              </h2>
              <p style={{ color: 'var(--ink-muted)', margin: 0, lineHeight: 1.6 }}>
                Gracias, {form.name}. Hemos recibido tu consulta y nos pondremos en contacto contigo pronto.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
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
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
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
                <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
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

              <button type="submit" className="btn-primary">
                Enviar mensaje <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
