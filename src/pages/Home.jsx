
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Gavel,
  ShieldCheck,
  Clock,
  TrendingUp
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

function Home() {

  // Temporary sample products.
  // We will replace these with Supabase data later.

  const featuredAuctions = [
    {
      id: 1,
      title: "Premium Gaming Laptop",
      category: "Electronics",
      description: "High-performance gaming laptop.",
      image_url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=700",
      starting_price: 45000,
      current_bid: 52000,
      bid_count: 12,
      status: "active",
      end_time: new Date(Date.now() + 86400000).toISOString()
    },
    {
      id: 2,
      title: "Vintage Luxury Watch",
      category: "Accessories",
      description: "Elegant classic luxury timepiece.",
      image_url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
      starting_price: 15000,
      current_bid: 18500,
      bid_count: 8,
      status: "active",
      end_time: new Date(Date.now() + 172800000).toISOString()
    },
    {
      id: 3,
      title: "Professional Camera",
      category: "Photography",
      description: "Capture every moment in detail.",
      image_url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
      starting_price: 30000,
      current_bid: 35000,
      bid_count: 15,
      status: "active",
      end_time: new Date(Date.now() + 43200000).toISOString()
    }
  ];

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
            {featuredAuctions.map((auction) => (
              <ProductCard
                key={auction.id}
                auction={auction}
              />
            ))}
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
