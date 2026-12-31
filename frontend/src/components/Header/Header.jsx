import "./Header.css";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

function Header() {
  return (
    <header className="header">
      <div className="header__brand">
        <div className="header__logo">
          <img src={logo} alt="Logo" />
        </div>

        <div className="header__brand-info">
          <h1>Casa em dia</h1>
        </div>
      </div>

      <div className="header__user">
        <Link to="/login" className="header_user_login">
          Login
        </Link>

        <Link to="/register" className="header_user_register">
          Register
        </Link>
      </div>
    </header>
  );
}

export default Header;
