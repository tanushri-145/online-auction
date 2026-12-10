
import { Gavel } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Gavel size={25} />
          <h2>BidSphere</h2>
          <p>Discover. Bid. Own.</p>
        </div>

        <div>
          <h4>Explore</h4>
          <p>Live Auctions</p>
          <p>Categories</p>
        </div>

        <div>
          <h4>Sell</h4>
          <p>Create an Auction</p>
          <p>Seller Dashboard</p>
        </div>

        <div>
          <h4>About</h4>
          <p>About BidSphere</p>
          <p>Contact Us</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} BidSphere. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
