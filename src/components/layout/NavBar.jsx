import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">Gamer Store</Link>
      
      <ul className="nav-links">
        <li>
          <NavLink 
            to="/category/monitores" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Monitores
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/category/gabinetes" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Gabinetes
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/category/sillas" 
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Sillas Gamer
          </NavLink>
        </li>
      </ul>

      <Link to="/cart">
        <CartWidget />
      </Link>
    </nav>
  );
};

export default NavBar;
