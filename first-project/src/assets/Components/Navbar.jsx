import "./Navbar.css"
import logo from '../images/logo.webp'
const Navbar = () => {
  return (<div className="navbar">
    <ul>
         <img src={logo} alt="" />
        <li>MENU</li>
        <li>LOCATION</li>
        <li>ABOUT</li>
        <li>CONTACT</li>
    </ul>
  </div>);
};

export default Navbar;