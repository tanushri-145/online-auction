
import { Link, NavLink } from "react-router-dom";
import { Gavel } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Gavel size={25} />
        <span>BidSphere</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/auctions">Explore Auctions</NavLink>
        <NavLink to="/create-auction">Sell</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </div>

      <Link to="/create-auction" className="nav-button">
        + Create Auction
      </Link>
    </nav>
  );
}

export default Navbar;
