import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import './galeria.css'

function Galeria() {
  return (
    <Container>
      <Row className="g-0">
        <Col style = {{ border: '2px solid black' }} ><img className = "imagen-galeria" src="/imagenes2/comida1.jpg" alt="" /></Col>
        <Col style = {{ border: '2px solid black' }} ><img className = "imagen-galeria" src="/imagenes2/comida2.jpg" alt="" /></Col>
        <Col style = {{ border: '2px solid black' }}><img className = "imagen-galeria" src="/imagenes2/paneton1.jpg" alt="" /></Col>
      </Row>
      <Row className="g-0">
        <Col style = {{ border: '2px solid black' }}><img className = "imagen-galeria" src="/imagenes2/paneton2.jpg" alt="" /></Col>
        <Col style = {{ border: '2px solid black' }}><img className = "imagen-galeria" src="/imagenes2/regalos1.jpg" alt="" /></Col>
        <Col style = {{ border: '2px solid black' }}><img className = "imagen-galeria" src="/imagenes2/regalos2.webp" alt="" /></Col>
      </Row>
    </Container>
  );
}
export default Galeria;