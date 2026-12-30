import React from 'react';
import { BRAND_NAME, CONTACT_EMAIL, WHATSAPP_LABEL, WHATSAPP_URL } from '../data/products';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="container-xl" style={{ paddingTop: 48, paddingBottom: 64, maxWidth: 820 }}>
      <h1 className="font-display" style={{ textTransform: 'uppercase', marginBottom: 8 }}>
        Política de privacidad
      </h1>
      <p className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--cream-muted)', marginBottom: 32 }}>
        Última actualización: 30 de diciembre de 2026
      </p>

      <div
        className="mova-panel"
        style={{ padding: 32, display: 'grid', gap: 20, fontSize: '0.94rem', lineHeight: 1.75, color: 'var(--cream-muted)' }}
      >
        <p style={{ margin: 0 }}>
          <strong style={{ color: 'var(--cream)' }}>{BRAND_NAME}</strong> administra esta tienda y este sitio web, incluidos toda la información, el contenido, las funciones, las herramientas, los productos y los servicios relacionados, para ofrecerte, como cliente, una experiencia de compra cuidadosamente diseñada.
        </p>

        <h2 className="font-display" style={{ fontSize: '0.98rem', color: 'var(--cream)', textTransform: 'uppercase', margin: '8px 0 0' }}>
          Información personal que recopilamos
        </h2>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8 }}>
          <li>
            <strong style={{ color: 'var(--cream)' }}>Detalles de contacto:</strong> nombre, dirección de envío o agencia Shalom, número de teléfono/WhatsApp, DNI y correo electrónico.
          </li>
          <li>
            <strong style={{ color: 'var(--cream)' }}>Información de las transacciones:</strong> artículos que ves, agregas al carrito, compras o coordinas para cambios.
          </li>
          <li>
            <strong style={{ color: 'var(--cream)' }}>Comunicaciones con nosotros:</strong> consultas enviadas mediante nuestro formulario o WhatsApp.
          </li>
        </ul>

        <h2 className="font-display" style={{ fontSize: '0.98rem', color: 'var(--cream)', textTransform: 'uppercase', margin: '8px 0 0' }}>
          Cómo usamos tu información
        </h2>
        <p style={{ margin: 0 }}>
          Utilizamos tu información exclusivamente para procesar tus pedidos, coordinar envíos a todo el Perú por Shalom o contraentrega en Lima, y brindarte soporte oportuno.
        </p>

        <h2 className="font-display" style={{ fontSize: '0.98rem', color: 'var(--cream)', textTransform: 'uppercase', margin: '8px 0 0' }}>
          Contacto
        </h2>
        <p style={{ margin: 0 }}>
          Si tienes alguna pregunta sobre nuestras prácticas de privacidad o deseas ejercer alguno de tus derechos, escríbenos a{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--cream)', textDecoration: 'underline' }}>
            {CONTACT_EMAIL}
          </a>{' '}
          o vía WhatsApp en{' '}
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" style={{ color: 'var(--cream)', textDecoration: 'underline' }}>
            {WHATSAPP_LABEL}
          </a>
          .
        </p>
      </div>
    </div>
  );
};
