import styled from "styled-components";
import Container from "./Container";

const Nav = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  background: #28a745;
  color: white;
  padding: 1rem 0;
  z-index: 999;
`;

const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
`;

const NavItem = styled.li`
  a {
    color: white;
    text-decoration: none;
    font-weight: bold;
    &:hover {
      text-decoration: underline;
    }
  }
`;

const Navbar = () => {
  return (
    <Nav>
      <Container>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2>Otálvaro</h2>
          <NavLinks>
            <NavItem><a href="../pages\home/HomeIntro.jsx">Inicio</a></NavItem>
            <NavItem><a href="../pages\home/Expierence.jsx">Projectos</a></NavItem>
            <NavItem><a href="../pages\home/ContactInfo.jsx">Contacto</a></NavItem>
            <NavItem><a href="../pages\home/Education.jsx">Educación</a></NavItem>
            <NavItem><a href="../pages\home/Skills.jsx">Habilidades</a></NavItem>
            <NavItem><a href="../pages\home/Hobbies.jsx">Hobbies</a></NavItem>
          </NavLinks>
        </div>
      </Container>
    </Nav>
  );
};

export default Navbar;
