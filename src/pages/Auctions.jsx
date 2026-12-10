
import { useState } from "react";
import { Search } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

const products = [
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
    category: "Fashion",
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

function Auctions() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <main className="page-container">
        <div className="page-heading">
          <span className="section-tag">EXPLORE THE MARKETPLACE</span>
          <h1>Discover Auctions</h1>
          <p>Find something extraordinary and make it yours.</p>
        </div>

        <div className="search-container">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-buttons">
          {["All", "Electronics", "Fashion", "Photography"].map((item) => (
            <button
              key={item}
              className={category === item ? "filter active" : "filter"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} auction={product} />
            ))
          ) : (
            <p>No auctions found.</p>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Auctions;
