import './Negacion.css'
import papoiTriste from '../assets/papoi triste.jpg'


interface NegacionProps {
  onRepent: () => void;
}

const Negacion: React.FC<NegacionProps> = ({ onRepent }) => {
  return (
    <div className="no-wrapper">
      <img src={papoiTriste} alt="Papoi triste" />
      <h1>NOOOOO!!!!</h1>
      <p>No aceptamos un “no” como respuesta</p>
      <button onClick={onRepent}>
        Botón de arrepentimiento
      </button>
    </div>
  );
};

export default Negacion;
