import React, { useState, useEffect } from 'react';
import Corazon from '../components/Corazon';
import './Sobre.css';

interface SobreProps {
  onOpen: () => void;
  senderName?: string;
  receiverName?: string;
}

const Sobre: React.FC<SobreProps> = ({
  onOpen,
  senderName = 'Luciano',
  receiverName = 'La Pich',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShowContent(true), 800);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <div className="sobre-page">
      <div
        className={`sobre-wrapper ${isOpen ? 'open' : ''}`}
        onClick={!isOpen ? () => setIsOpen(true) : undefined}
      >
        <div className="lid front" />
        <div className="lid back" />

        <div className="sobre-body">
          <div className="sobre-names">
            <div className="name-block">
              <span className="label">De</span>
              <span className="name text-script">{senderName}</span>
            </div>

            <div className="name-block">
              <span className="label">Para</span>
              <span className="name text-script">{receiverName}</span>
            </div>
          </div>
        </div>

        <div className={`letter ${isOpen ? 'out' : ''}`}>
          <div className={`letter-content ${showContent ? 'show' : ''}`}>
            <h3 className="letter-title">¡Hola Amorrrr!</h3>

            <p>Hay algo que quiero decirte…</p>
            <p>
              Esta es la sorpresa que te estaba preparando,<br />
              La hice con mucho cariño.
            </p>
            <p>
              tocá el corazón
            </p>

            <div className="heart-wrapper">
              <Corazon onClick={onOpen} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sobre;
