"use client"
import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import styles from '../page.module.css'
import { useState } from 'react';


export default function AppNavbar() {
  const [expanded, setExpanded] = useState(false);

  const closeMenu = () => setExpanded(false);

  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark" className={styles.navbar} expanded={expanded}>
      <Container>
        <Navbar.Brand as={Link} href="/" onClick={closeMenu}>Emiliano</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" onClick={()=>setExpanded(!expanded)} />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} href="/experience" active={false} onClick={closeMenu}>Experience</Nav.Link>
            <Nav.Link as={Link} href="/contact" active={false} onClick={closeMenu}>Contact</Nav.Link>
    
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}