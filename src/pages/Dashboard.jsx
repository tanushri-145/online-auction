
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Gavel, Package, TrendingUp } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { supabase } from "../supabase";

function Dashboard() {
  const [auctions, setAuctions] = useState([]);
  const [totalBids, setTotalBids] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboard() {
      const [auctionResult, bidResult] = await Promise.all([
        supabase.from("auctions").select("*"),
        supabase.from("bids").select("*", { count: "exact", head: true })
      ]);

      if (auctionResult.error) {
        setError(auctionResult.error.message);
      } else {
        setAuctions(auctionResult.data || []);
      }

      if (bidResult.error) {
        setError(bidResult.error.message);
      } else {
        setTotalBids(bidResult.count || 0);
      }

      setLoading(false);
    }

    fetchDashboard();
  }, []);

  const activeAuctions = auctions.filter(
    (auction) =>
      auction.status === "active" &&
      new Date(auction.end_time) > new Date()
  );

  return (
    <>
      <Navbar />

      <main className="page-container">
        <div className="dashboard-heading">
          <div>
            <span className="section-tag">YOUR ACTIVITY</span>
            <h1>Seller Dashboard</h1>
            <p>Manage your auctions and track their progress.</p>
          </div>

          <Link to="/create-auction" className="primary-btn">
            <PlusCircle size={18} /> Create Auction
          </Link>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <Package size={25} />
            <span>Total Listings</span>
            <h2>{loading ? "..." : auctions.length}</h2>
          </div>

          <div className="stat-card">
            <Gavel size={25} />
            <span>Active Auctions</span>
            <h2>{loading ? "..." : activeAuctions.length}</h2>
          </div>

          <div className="stat-card">
            <TrendingUp size={25} />
            <span>Total Bids</span>
            <h2>{loading ? "..." : totalBids}</h2>
          </div>
        </div>

        <section className="dashboard-listings">
          <h2>Your Auctions</h2>

          {loading ? (
            <p>Loading auctions...</p>
          ) : error ? (
            <p>{error}</p>
          ) : auctions.length === 0 ? (
            <p>No auctions available yet.</p>
          ) : (
            <div className="product-grid">
              {auctions.map((auction) => (
                <ProductCard key={auction.id} auction={auction} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Dashboard;
