import React, { useState } from 'react';
import './styles/global.css';
import Propuesta from './pages/Propuesta';
import Sobre from './pages/Sobre';
import Confirmacion from './pages/Confirmacion';
import Negacion from './pages/Negacion'

type Page = 'propuesta' | 'sobre' | 'confirmacion' | 'negacion';

const App: React.FC = () => {
  
  const [currentPage, setCurrentPage] = useState<Page>('sobre');
  const [visible, setVisible] = useState(true);

  // ─── Configuración personalizable ───
  const config = {
    senderName: 'Luciano',
    receiverName: 'La Poch',
    initialA: 'A',
    initialB: 'R',
  };

  // ─── Transición entre páginas ───
  const navigateTo = (page: Page) => {
    setVisible(false);          // fade out página actual
    setTimeout(() => {
      setCurrentPage(page);     // swaps la vista
      setVisible(true);         // fade in nueva vista
    }, 400);
  };

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.4s ease',
        minHeight: '100vh',
      }}
    >
      {currentPage === 'propuesta' && (
        <Propuesta
          onAccept={() => navigateTo('confirmacion')}
          onReject={() => navigateTo('negacion')}
        />
      )}


      {currentPage === 'sobre' && (
        <Sobre
          onOpen={() => navigateTo('propuesta')}
          senderName={config.senderName}
          receiverName={config.receiverName}
        />
      )}

      {currentPage === 'confirmacion' && (
        <Confirmacion
          initialA={config.initialA}
          initialB={config.initialB}
        />
      )}

      {currentPage === 'negacion' && (
        <Negacion onRepent={() => navigateTo('propuesta')} />
      )}

    </div>
    
  );
};

export default App;