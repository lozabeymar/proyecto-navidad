import Carousel from 'react-bootstrap/Carousel';
import './carrusel.css';


function Carrusel() {
  return (
    <Carousel>
      <Carousel.Item>
        <img className = "imagen-carrusel" src="/imagenes/Navidad1.jpg"/>       
        <Carousel.Caption>
          <h3>Feliz Navidad a todos</h3>         
        </Carousel.Caption>
      </Carousel.Item>
      
      <Carousel.Item>
        <img className = "imagen-carrusel" src="/imagenes/Navidad2.jpg" alt="" />
        <Carousel.Caption>
          <h3>Decoracion para la casa en esta epoca</h3>          
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className = "imagen-carrusel" src="/imagenes/Navidad3.jpg" alt="" />        
        <Carousel.Caption>
          <h3>Recordadndo el verdadero origen de la navidad</h3>          
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Carrusel;