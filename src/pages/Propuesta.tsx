import letter from '../assets/love letter.png';
import './Propuesta.css';

interface PropuestaProps {
  onAccept: () => void;
  onReject: () => void;
}

const Propuesta: React.FC<PropuestaProps> = ({ onAccept, onReject }) => {
  return (
    <div className="page-wrapper">
      <div
        className="paper"
        style={{ backgroundImage: `url(${letter})` }}
      >
        <div className="paper-content">
          <div className="choices">

            <label className="handmade-option">
              <input
                type="radio"
                name="valentin"
                onChange={onAccept}
              />
              <span className="box" />
              <span className="text">Acepto</span>
            </label>

            <label className="handmade-option">
              <input
                type="radio"
                name="valentin"
                onChange={onReject}
              />
              <span className="box" />
              <span className="text">No quiero</span>
            </label>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Propuesta;
