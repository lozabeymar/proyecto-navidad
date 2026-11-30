import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, Outlet, useLocation} from 'react-router-dom';

function Layout() {
  const location = useLocation();

  let titulo = '';

  if (location.pathname === '/') {
    titulo = 'Página Principal';
  } else if (location.pathname === '/Carrusel') {
    titulo = 'Carrusel Navideño';
  } else if (location.pathname === '/Galeria') {
    titulo = 'Galería Navideña';
  } else if (location.pathname === '/Contador') {
    titulo = 'Contador';
  } else if (location.pathname === '/Libre') {
    titulo = 'Tradiciones Navideñas';
  }
  return (
    <Container>
      <Row>
        <Col style = {{ border: '2px solid black' }}> {titulo} </Col>
      </Row>
      <Row>
        <Col style = {{ border: '2px solid black' }}>
            <Navbar bg="light" data-bs-theme="light">
                <Container>
                    <Navbar.Brand as={Link} to="/">Navbar</Navbar.Brand>
                        <Nav className="me-auto">
                            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                            <Nav.Link as={Link} to="/Carrusel">Carrusel</Nav.Link>
                            <Nav.Link as={Link} to="/Galeria">Galeria</Nav.Link>
                            <Nav.Link as={Link} to="/Contador">Contador</Nav.Link>
                            <Nav.Link as={Link} to="/Libre">Libre</Nav.Link>
                        </Nav>
                </Container>
            </Navbar>
        </Col>
      </Row>
      <Row style={{ minHeight: '400px' }}>
        <Col className="d-flex justify-content-center" md = {8} style = {{ border: '2px solid black' }} > <Outlet /></Col>
       
        <Col md = {4} style = {{ border: '2px solid black' }} >Seccion de redes Sociales</Col>
      </Row>
      <Row>
        <Col style = {{ border: '2px solid black' }}>Beymar Orlando Loza Mayta</Col>
      </Row>
    </Container>
  );
}

export default Layout;