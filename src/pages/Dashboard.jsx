
import { Link } from "react-router-dom";
import { PlusCircle, Gavel, Package, TrendingUp } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard() {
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
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <Gavel size={25} />
            <span>Active Auctions</span>
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <TrendingUp size={25} />
            <span>Total Bids</span>
            <h2>0</h2>
          </div>
        </div>

        <section className="dashboard-listings">
          <h2>Your Auctions</h2>
          <p>
            Your published auctions will appear here once connected
            to Supabase.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Dashboard;
