import './Polaroid.css';
import foto1 from '../assets/imagen 1.jpeg'
import foto2 from '../assets/imagen 2.jpeg'
import foto3 from '../assets/imagen 3.jpeg'
import video from '../assets/papoi feliz.mp4'


const PolaroidDecorations = () => {
  return (
    <div className="polaroid-layer">
      {/* Foto 1 */}
      <div className="polaroid p1">
        <img src={foto1} alt="Nosotros 1" />
      </div>

      {/* Foto 2 */}
      <div className="polaroid p2">
        <img src={foto2} alt="Nosotros 2" />
      </div>

      {/* Foto 3 */}
      <div className="polaroid p3">
        <img src={foto3} alt="Nosotros 3" />
      </div>

      {/* Video */}
      <div className="polaroid video p4">
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    </div>
  );
};

export default PolaroidDecorations;
