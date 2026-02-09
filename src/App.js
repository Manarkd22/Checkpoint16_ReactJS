import React from "react";
import { Navbar, Container, Nav, Card, Row, Col, Button } from "react-bootstrap";
import MonImage from "./images/developper.jpg";


function App() {
  return (
    <>
      {/* Barre de navigation */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand href="#home">Mon App</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Accueil</Nav.Link>
              <Nav.Link href="#features">Fonctionnalités</Nav.Link>
              <Nav.Link href="#pricing">Tarifs</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero section */}
      <Container fluid className="bg-light text-center py-5">
        <h1 className="display-4">Bienvenue sur mon projet React-Bootstrap</h1>
        <p className="lead">Découvrez un design moderne et responsive facilement.</p>
        <Button variant="primary" size="lg">Commencer</Button>
      </Container>

      {/* Cartes */}
      <Container className="my-5">
        <Row className="g-4">
          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Img variant="top" src={MonImage} />
              <Card.Body>
                <Card.Title>Carte 1</Card.Title>
                <Card.Text>
                  Ceci est la première carte. Vous pouvez ajouter du texte ou une image ici.
                </Card.Text>
                <Button variant="primary">En savoir plus</Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Img variant="top" src={MonImage} />
              <Card.Body>
                <Card.Title>Carte 2</Card.Title>
                <Card.Text>
                  Ceci est la deuxième carte. Personnalisez-la avec vos informations.
                </Card.Text>
                <Button variant="primary">En savoir plus</Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Img variant="top" src={MonImage} />
              <Card.Body>
                <Card.Title>Carte 3</Card.Title>
                <Card.Text>
                  Ceci est la troisième carte. Ajoutez du contenu, des boutons ou des images.
                </Card.Text>
                <Button variant="primary">En savoir plus</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <Container fluid className="bg-dark text-white text-center py-3">
        &copy; 2026 Mon App. Tous droits réservés.
      </Container>
    </>
  );
}

export default App;
