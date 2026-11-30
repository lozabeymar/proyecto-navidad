import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Libre() {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="/imagenes3/estrella-belen.jpg" />
      <Card.Body>
        <Card.Title>El Origen de la Navidad</Card.Title>
        <Card.Text>
          Pero el angel les dijo: No temmáis; porque he aqui os doy nuevas de grangozo,
          que sera para todo el pueblo: que os ha nacido hoy, en la ciudad de David, un
          Salvador, que es Cristo el Señor.
          <br />
          Lucas 2:10-11
        </Card.Text>      
      </Card.Body>
    </Card>
  );
}

export default Libre;