import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function FraudNotice() {
  return (
    <div className="fraud-notice-strip" role="alert">
      <div className="container notice-inner">
        <p className="notice-text">
          <strong>ALERTA DE FRAUDE:</strong> Protéjase de estafadores que se hacen pasar por nuestra editorial.{' '}
          <a href="#fraud-info" className="notice-link">
            Más información.
          </a>
        </p>
      </div>
    </div>
  );
}
