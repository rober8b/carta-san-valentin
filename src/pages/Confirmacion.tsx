import React, { useEffect, useState } from 'react';
import './Confirmacion.css';
import fondo from '../assets/fondo confirmacion.jpg';
import PolaroidDecorations from '../components/Polaroid';

interface ConfirmacionProps {
  initialA?: string;
  initialB?: string;
}

interface ConfettiParticle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  rotation: number;
}

const Confirmacion: React.FC<ConfirmacionProps> = () => {
  const [showContent, setShowContent] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiParticle[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 200);

    const colors = ['#fff', '#f5c6d0', '#f9d4df', '#d4566a', '#fff0f3'];
    const particles = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 1.2,
      duration: 2.4 + Math.random() * 2,
      size: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
    }));

    setConfetti(particles);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="confirmacion-page">
      {/* Decoraciones */}
      <PolaroidDecorations />

      {/* Confetti */}
      {confetti.map((p) => (
        <div
          key={p.id}
          className="confetti"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.3}px`,
            background: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotation}deg)`,
            borderRadius: p.id % 3 === 0 ? '50%' : '2px',
          }}
        />
      ))}

      {/* ESCENA */}
      <div className="scene">
        <div
          className="confirmacion-card"
          style={{ backgroundImage: `url(${fondo})` }}
        >
          <div className={`card-content ${showContent ? 'show' : ''}`}>
            <h1>
              Confirmado<br />oficialmente:
            </h1>

            <p>
              Gracias por decir que sí y por elegirme,<br />
              Sos todo lo que quiero<br />
              Ahora queda cada vez menos para que nos veamos,<br />
              Me esta matando la espera,<br />
              Te amo mucho 
              <br />
              <p>ps: te tengo otra sorpesa pero te la doy en persona ;)</p>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Confirmacion;
