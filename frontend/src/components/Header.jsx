import logo from "../assets/logo.png";
import principal from "../assets/dblogo1.png";
import statue from "../assets/statue.png";   // keep only if used later
import banner from "../assets/banner.png";   // keep only if used later
import "../styles/Header.css";

function Header() {
  return (
    <div className="header">
      {/* HEADER LOGO */}
      <img src={logo} alt="logo" className="header-logo" />

      {/* HEADER TEXT */}
      <div className="header-text">
        <h1>SACRED HEART COLLEGE (AUTONOMOUS), TIRUPATTUR.</h1>
        <h3>(Affiliated to Thiruvalluvar University, Vellore)</h3>
        <p>
          Accredited by NAAC (5th cycle – under RAF) with a CGPA of 3.53/4
          at 'A++' Grade
        </p>
      </div>

      {/* PRINCIPAL IMAGE */}
      <img
        src={principal}
        alt="principal"
        className="header-principal"
      />
    </div>
  );
}

export default Header;
