"use client";
import Link from "next/link";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { profile } from "@/data/profile";
import Icon from "./svg-icon";
import ModeToggle from "./mode-toggle";

const sections = ["About", "Experience", "Projects", "Stack", "Education", "Contact"];

export default function AppNavbar() {
  return (
    <header className="site-header">
      <Navbar expand="lg" collapseOnSelect aria-label="Sections">
        <div className="container site-header__inner">
          <Link className="brand" href="/#top">
            <span className="brand__mark" aria-hidden="true">EA</span>
            <span className="brand__name">{profile.name}</span>
          </Link>
          <div className="site-header__tools">
            <ModeToggle />
            <Navbar.Toggle aria-controls="site-nav"><Icon name="menu" /></Navbar.Toggle>
          </div>
          <Navbar.Collapse id="site-nav">
            <Nav className="ms-auto" activeKey="">
              {sections.map((name) => (
                <Nav.Link key={name} href={`/#${name.toLowerCase()}`}>{name}</Nav.Link>
              ))}
            </Nav>
          </Navbar.Collapse>
        </div>
      </Navbar>
    </header>
  );
}
