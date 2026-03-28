import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <ul>
      <li><Link to="/Home">Home</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/login">Login</Link></li>
      <li><Link to="/sign">Sign</Link></li>
       <li><Link to="/aryan">Aryan</Link></li>
              <li><Link to="/table">Table</Link></li> 
    </ul>
  );
}; 

export default Navbar;
