import { NavLink } from "react-router-dom";
import logo from "/assets/logo.png";
import "./index.css";

function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <NavLink to="/" className="navbar-logo">
          <img
            src={logo}
            className="logo"
            width="30"
            height="33"
            alt="Website logo"
          />
        </NavLink>

        <NavLink to="/wiki" className="nav-item">
          Wiki
        </NavLink>
      </nav>

      <nav className="navbar">
        <NavLink to="/" className="navbar-logo">
          <img
            src={logo}
            className="logo"
            width="15"
            height="16"
            alt="Website logo"
          />
        </NavLink>

        <NavLink to="/wiki" className="nav-item">
          Wiki
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
