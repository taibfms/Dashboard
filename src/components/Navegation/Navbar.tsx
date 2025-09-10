import { Link } from "react-router-dom";
import "./layout.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/contacts">Contacts</Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><Link to="/locations">Locations</Link></li>
        <li><Link to="/automations">Automations</Link></li>
        <li><Link to="/settings">Settings</Link></li>
      </ul>
    </nav>
  );
}
