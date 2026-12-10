
import { useState } from "react";
import { Upload } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CreateAuction() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    seller_name: "",
    category: "Electronics",
    starting_price: "",
    end_time: "",
    image: null
  });

  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setForm({ ...form, image: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (new Date(form.end_time) <= new Date()) {
      setMessage("Please select a future auction end time.");
      return;
    }

    setMessage(
      "Form validated! Supabase listing creation will be connected next."
    );
  };

  return (
    <>
      <Navbar />

      <main className="create-container">
        <div className="page-heading">
          <span className="section-tag">SELL WITH BIDSPHERE</span>
          <h1>Create an Auction</h1>
          <p>List your product and let the bidding begin.</p>
        </div>

        <form className="auction-form" onSubmit={handleSubmit}>
          <label>Product Name</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />

          <label>Seller Name</label>
          <input
            name="seller_name"
            value={form.seller_name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe your product"
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Photography</option>
            <option>Collectibles</option>
            <option>Home & Living</option>
            <option>Sports</option>
          </select>

          <label>Starting Price (₹)</label>
          <input
            type="number"
            name="starting_price"
            value={form.starting_price}
            onChange={handleChange}
            min="1"
            required
          />

          <label>Auction End Time</label>
          <input
            type="datetime-local"
            name="end_time"
            value={form.end_time}
            onChange={handleChange}
            required
          />

          <label>Product Image</label>
          <label className="upload-area">
            <Upload size={28} />
            <span>Choose a product image</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              required
            />
          </label>

          {preview && (
            <img
              src={preview}
              alt="Product preview"
              className="image-preview"
            />
          )}

          <button type="submit" className="primary-btn">
            Publish Auction
          </button>

          {message && <p className="form-message">{message}</p>}
        </form>
      </main>

      <Footer />
    </>
  );
}

export default CreateAuction;
