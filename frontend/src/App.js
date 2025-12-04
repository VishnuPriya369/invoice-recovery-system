import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';
import CaseList from './components/CaseList';
import CreateCase from './components/CreateCase';
import CaseDetail from './components/CaseDetail';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="/">Invoice Recovery System</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="/cases">All Cases</Nav.Link>
                <Nav.Link href="/create">Create New Case</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container>
          <Routes>
            <Route path="/" element={<Navigate to="/cases" />} />
            <Route path="/cases" element={<CaseList />} />
            <Route path="/create" element={<CreateCase />} />
            <Route path="/cases/:id" element={<CaseDetail />} />
          </Routes>
        </Container>
      </div>
    </Router>
  );
}

export default App;