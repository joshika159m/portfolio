import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Footer() {
  return (
    <footer style={footer}>
      <div style={icons}>
        <a
          href="https://github.com/joshika159m"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub size={26} style={iconStyle} />
        </a>

        <a
          href="https://www.linkedin.com/in/joshika-m159/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin size={26} style={iconStyle} />
        </a>

        <a
          href="https://leetcode.com/u/joshikaa159/"
          target="_blank"
          rel="noreferrer"
        >
          <SiLeetcode size={26} style={iconStyle} />
        </a>
      </div>

      <p style={{ marginTop: "10px" }}>© 2026 JOSHIKA | MERN Portfolio</p>
    </footer>
  );
}

/* STYLES */
const footer = {
  background: "#111",
  color: "white",
  padding: "20px",
  textAlign: "center",
};

const icons = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
};

const iconStyle = {
  color: "white",
  cursor: "pointer",
  transition: "0.3s",
};

export default Footer;
