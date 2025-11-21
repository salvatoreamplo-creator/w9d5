import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './assets/conponent/NavBar';
import './App.css';
import Footer from './assets/conponent/Footer';
import Movie from './assets/conponent/Movie';
import Container from 'react-bootstrap/';
import  Row  from 'react-bootstrap';
import Col from 'react-bootstrap';
function App() {
  return (
    <>
      <NavBar />
      <Container>
      <Row>
        <Col xs={12} md={6} >
        <Movie />
        </Col>
        </Row>
</Container>
      <Footer />
    </>
  );
}

export default App;
