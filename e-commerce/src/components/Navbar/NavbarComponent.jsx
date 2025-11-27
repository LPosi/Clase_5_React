import "./Navbar.css";
import { Link } from "react-router-dom";

const NavbarComponent = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">CUBO 3D</h1>

      <ul className="nav-links">
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/about">Acerca de</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavbarComponent;
