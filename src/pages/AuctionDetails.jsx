
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Gavel } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Countdown from "../components/Countdown";
import { supabase } from "../supabase";

function AuctionDetails() {
  const { id } = useParams();

  const [auction, setAuction] = useState(null);
  const [bidder, setBidder] = useState("");
  const [bid, setBid] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchAuction() {
      const { data, error } = await supabase
        .from("auctions")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error(error);
        setMessage(error.message);
      } else {
        setAuction(data);
      }

      setLoading(false);
    }

    fetchAuction();
  }, [id]);

  async function handleBid(e) {
    e.preventDefault();
    setMessage("");

    if (!bidder.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    if (!bid || Number(bid) <= Number(auction.current_bid)) {
      setMessage("Your bid must be higher than the current bid.");
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.rpc("place_bid", {
      p_auction_id: id,
      p_bidder_name: bidder.trim(),
      p_amount: Number(bid)
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Your bid has been placed successfully!");

      const { data } = await supabase
        .from("auctions")
        .select("*")
        .eq("id", id)
        .single();

      if (data) setAuction(data);

      setBid("");
    }

    setSubmitting(false);
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="page-container">
          <h2>Loading auction...</h2>
        </main>
        <Footer />
      </>
    );
  }

  if (!auction) {
    return (
      <>
        <Navbar />
        <main className="page-container">
          <h2>Auction not found.</h2>
          <p>{message}</p>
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
            <h2>
              ₹{Number(auction.current_bid).toLocaleString("en-IN")}
            </h2>
            <span>
              Starting price: ₹
              {Number(auction.starting_price).toLocaleString("en-IN")}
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
              min={Number(auction.current_bid) + 1}
              required
            />

            <button
              type="submit"
              className="primary-btn"
              disabled={submitting}
            >
              <Gavel size={18} />
              {submitting ? "Placing bid..." : "Place Bid"}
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
