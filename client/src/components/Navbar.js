import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "15px", background: "#111" }}>
      <Link to="/" style={link}>Home</Link>
      <Link to="/about" style={link}>About</Link>
      <Link to="/skills" style={link}>Skills</Link>
      <Link to="/projects" style={link}>Projects</Link>
      <Link to="/contact" style={link}>Contact</Link>
    </nav>
  );
}

const link = {
  color: "white",
  marginRight: "15px",
  textDecoration: "none"
};

export default Navbar;
