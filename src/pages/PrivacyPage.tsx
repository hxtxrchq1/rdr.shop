import React from 'react';
import { CONTACT_EMAIL } from '../data/products';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="container-xl" style={{ paddingTop: 48, paddingBottom: 64, maxWidth: 820 }}>
      <h1 className="font-display" style={{ textTransform: 'uppercase', marginBottom: 8 }}>
        Política de privacidad
      </h1>
      <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginBottom: 32 }}>
        Última actualización: 21 de diciembre de 2026
      </p>

      <div style={{ display: 'grid', gap: 20, fontSize: '0.94rem', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
        <p>
          <strong style={{ color: 'var(--ink)' }}>RDREST.</strong> administra esta tienda y este sitio web, incluidos toda la información, el contenido, las funciones, las herramientas, los productos y los servicios relacionados, para ofrecerte, como cliente, una experiencia de compra cuidadosamente diseñada.
        </p>

        <h2 style={{ fontSize: '1.05rem', color: 'var(--ink)', textTransform: 'uppercase', margin: '12px 0 0' }}>
          Información personal que recopilamos
        </h2>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8 }}>
          <li>
            <strong>Detalles de contacto:</strong> nombre, dirección de envío o agencia Shalom, número de teléfono/WhatsApp, DNI y correo electrónico.
          </li>
          <li>
            <strong>Información de las transacciones:</strong> artículos que ves, agregas al carrito, compras o coordinas para cambios.
          </li>
          <li>
            <strong>Comunicaciones con nosotros:</strong> consultas enviadas mediante nuestro formulario o WhatsApp.
          </li>
        </ul>

        <h2 style={{ fontSize: '1.05rem', color: 'var(--ink)', textTransform: 'uppercase', margin: '12px 0 0' }}>
          Cómo usamos tu información
        </h2>
        <p>
          Utilizamos tu información exclusivamente para procesar tus pedidos, coordinar envíos a todo el Perú por Shalom o contraentrega en Lima, y brindarte soporte oportuno.
        </p>

        <h2 style={{ fontSize: '1.05rem', color: 'var(--ink)', textTransform: 'uppercase', margin: '12px 0 0' }}>
          Contacto
        </h2>
        <p>
          Si tienes alguna pregunta sobre nuestras prácticas de privacidad o deseas ejercer alguno de tus derechos, escríbenos a{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--ink)', textDecoration: 'underline' }}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
};
