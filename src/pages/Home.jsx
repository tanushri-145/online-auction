import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Gavel,
  ShieldCheck,
  Clock,
  TrendingUp
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { supabase } from "../supabase";

function Home() {
  const [featuredAuctions, setFeaturedAuctions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch featured auctions from Supabase
  useEffect(() => {
    const fetchFeaturedAuctions = async () => {
      const { data, error } = await supabase
        .from("auctions")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(3);

      if (error) {
        console.error("Error fetching featured auctions:", error);
      } else {
        setFeaturedAuctions(data || []);
      }

      setLoading(false);
    };

    fetchFeaturedAuctions();
  }, []);

  const categories = [
    "Electronics",
    "Fashion",
    "Collectibles",
    "Photography",
    "Home & Living",
    "Sports"
  ];

  return (
    <>
      <Navbar />

      <main>

        {/* HERO SECTION */}

        <section className="hero">
          <div className="hero-content">

            <span className="hero-tag">
              <Gavel size={15} />
              THE ART OF BIDDING
            </span>

            <h1>
              Discover. Bid.
              <span> Own Something Extraordinary.</span>
            </h1>

            <p>
              Explore exclusive products, compete in live auctions
              and discover something worth owning.
            </p>

            <div className="hero-buttons">
              <Link to="/auctions" className="primary-btn">
                Explore Auctions <ArrowRight size={18} />
              </Link>

              <Link to="/create-auction" className="secondary-btn">
                Start Selling
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <h3>500+</h3>
                <span>Products Listed</span>
              </div>

              <div>
                <h3>120+</h3>
                <span>Active Auctions</span>
              </div>

              <div>
                <h3>1K+</h3>
                <span>Happy Bidders</span>
              </div>
            </div>

          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900"
              alt="Luxury watch"
            />

            <div className="floating-card">
              <TrendingUp size={20} />
              <div>
                <strong>Live Bidding</strong>
                <span>Discover exciting deals</span>
              </div>
            </div>
          </div>
        </section>


        {/* FEATURES */}

        <section className="features">
          <div>
            <ShieldCheck size={25} />
            <h3>Secure Bidding</h3>
            <p>Validated bids and transparent auction records.</p>
          </div>

          <div>
            <Clock size={25} />
            <h3>Live Auctions</h3>
            <p>Track auction deadlines in real time.</p>
          </div>

          <div>
            <Gavel size={25} />
            <h3>Easy Listing</h3>
            <p>Create and manage your own auctions.</p>
          </div>
        </section>


        {/* FEATURED AUCTIONS */}

        <section className="featured-section">

          <div className="section-heading">
            <div>
              <span className="section-tag">HANDPICKED FOR YOU</span>
              <h2>Featured Auctions</h2>
              <p>Explore some of our exciting ongoing auctions.</p>
            </div>

            <Link to="/auctions" className="text-link">
              View All <ArrowRight size={17} />
            </Link>
          </div>

          <div className="product-grid">
            {loading ? (
              <p>Loading featured auctions...</p>
            ) : featuredAuctions.length > 0 ? (
              featuredAuctions.map((auction) => (
                <ProductCard
                  key={auction.id}
                  auction={auction}
                />
              ))
            ) : (
              <p>No active auctions available right now.</p>
            )}
          </div>

        </section>


        {/* CATEGORIES */}

        <section className="categories-section">

          <div className="section-heading">
            <div>
              <span className="section-tag">EXPLORE</span>
              <h2>Browse Categories</h2>
              <p>Find something that catches your eye.</p>
            </div>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <Link
                to={`/auctions?category=${encodeURIComponent(category)}`}
                className="category-card"
                key={category}
              >
                <span>{category}</span>
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>

        </section>


        {/* SELLER BANNER */}

        <section className="seller-banner">
          <div>
            <span>HAVE SOMETHING VALUABLE?</span>
            <h2>Turn your products into exciting auctions.</h2>
            <p>List your product and let the bidding begin.</p>
          </div>

          <Link to="/create-auction" className="primary-btn">
            Create an Auction <ArrowRight size={18} />
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Home;
