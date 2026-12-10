
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Gavel } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Countdown from "../components/Countdown";

const sampleAuctions = [
  {
    id: "1",
    title: "Premium Gaming Laptop",
    category: "Electronics",
    description: "High-performance gaming laptop with excellent graphics and processing capabilities.",
    image_url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=900",
    starting_price: 45000,
    current_bid: 52000,
    end_time: new Date(Date.now() + 86400000).toISOString()
  },
  {
    id: "2",
    title: "Vintage Luxury Watch",
    category: "Fashion",
    description: "An elegant classic timepiece for collectors.",
    image_url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900",
    starting_price: 15000,
    current_bid: 18500,
    end_time: new Date(Date.now() + 172800000).toISOString()
  },
  {
    id: "3",
    title: "Professional Camera",
    category: "Photography",
    description: "Professional photography camera for capturing beautiful moments.",
    image_url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900",
    starting_price: 30000,
    current_bid: 35000,
    end_time: new Date(Date.now() + 43200000).toISOString()
  }
];

function AuctionDetails() {
  const { id } = useParams();
  const auction = sampleAuctions.find(
    (item) => item.id === id
  );

  const [bid, setBid] = useState("");
  const [bidder, setBidder] = useState("");
  const [message, setMessage] = useState("");

  const handleBid = (e) => {
    e.preventDefault();

    if (!bidder.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    if (!bid || Number(bid) <= auction.current_bid) {
      setMessage("Your bid must be higher than the current bid.");
      return;
    }

    setMessage(
      "Demo only: bidding will be connected to Supabase next."
    );
  };

  if (!auction) {
    return (
      <>
        <Navbar />
        <main className="page-container">
          <h2>Auction not found.</h2>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="details-container">
        <div className="details-image">
          <img src={auction.image_url} alt={auction.title} />
        </div>

        <div className="details-info">
          <span className="section-tag">{auction.category}</span>

          <h1>{auction.title}</h1>

          <p>{auction.description}</p>

          <div className="current-bid-box">
            <span>Current Highest Bid</span>
            <h2>₹{auction.current_bid.toLocaleString("en-IN")}</h2>
            <span>
              Starting price: ₹{auction.starting_price.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="details-countdown">
            <span>Time remaining</span>
            <Countdown endTime={auction.end_time} />
          </div>

          <form onSubmit={handleBid} className="bid-form">
            <input
              type="text"
              placeholder="Your name"
              value={bidder}
              onChange={(e) => setBidder(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Enter your bid (₹)"
              value={bid}
              onChange={(e) => setBid(e.target.value)}
              min={auction.current_bid + 1}
              required
            />

            <button type="submit" className="primary-btn">
              <Gavel size={18} /> Place Bid
            </button>
          </form>

          {message && <p className="form-message">{message}</p>}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default AuctionDetails;
