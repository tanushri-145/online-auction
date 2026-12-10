import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { supabase } from "../supabase";

function Auctions() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAuctions() {
      const { data, error } = await supabase
        .from("auctions")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching auctions:", error);
        setError(error.message);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    }

    fetchAuctions();
  }, []);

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

        {loading ? (
          <p>Loading auctions...</p>
        ) : error ? (
          <p>Could not load auctions: {error}</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} auction={product} />
              ))
            ) : (
              <p>No auctions found.</p>
            )}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default Auctions;
