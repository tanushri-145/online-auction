
import { Link } from "react-router-dom";
import { Clock, Gavel } from "lucide-react";
import Countdown from "./Countdown";

function ProductCard({ auction }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img
          src={auction.image_url}
          alt={auction.title}
        />

        <span className="auction-status">
          {auction.status === "active" ? "LIVE AUCTION" : "ENDED"}
        </span>
      </div>

      <div className="product-info">
        <p className="product-category">
          {auction.category || "Collectibles"}
        </p>

        <h3>{auction.title}</h3>

        <p className="product-description">
          {auction.description}
        </p>

        <div className="bid-details">
          <div>
            <span>Current Bid</span>
            <h3>₹{Number(auction.current_bid || auction.starting_price).toLocaleString("en-IN")}</h3>
          </div>

          <div className="bid-count">
            <Gavel size={17} />
            {auction.bid_count || 0} bids
          </div>
        </div>

        <div className="card-countdown">
          <Clock size={16} />
          <Countdown endTime={auction.end_time} />
        </div>

        <Link
          to={`/auction/${auction.id}`}
          className="view-auction"
        >
          View Auction →
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
