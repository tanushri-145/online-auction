
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { supabase } from "../supabase";

function CreateAuction() {
  const navigate = useNavigate();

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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    setForm((prev) => ({ ...prev, image: file }));
    setPreview(URL.createObjectURL(file));
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (new Date(form.end_time) <= new Date()) {
      setMessage("Please select a future auction end time.");
      return;
    }

    if (!form.image) {
      setMessage("Please select a product image.");
      return;
    }

    setIsSubmitting(true);

    let uploadedPath = null;

    try {
      // 1. Upload image to Supabase Storage
      const fileExtension = form.image.name.split(".").pop();
      const fileName = `${crypto.randomUUID()}.${fileExtension}`;
      uploadedPath = fileName;

      const { error: uploadError } = await supabase.storage
        .from("auction-images")
        .upload(fileName, form.image, {
          cacheControl: "3600",
          upsert: false,
          contentType: form.image.type
        });

      if (uploadError) throw uploadError;

      // 2. Get the public image URL
      const { data: imageData } = supabase.storage
        .from("auction-images")
        .getPublicUrl(fileName);

      const imageUrl = imageData.publicUrl;

      // 3. Insert auction details into the database
      const { data: auction, error: insertError } = await supabase
        .from("auctions")
        .insert([
          {
            title: form.title.trim(),
            description: form.description.trim(),
            seller_name: form.seller_name.trim(),
            category: form.category,
            starting_price: Number(form.starting_price),
            current_bid: Number(form.starting_price),
            end_time: new Date(form.end_time).toISOString(),
            image_url: imageUrl,
            status: "active"
          }
        ])
        .select()
        .single();

      if (insertError) throw insertError;

      // 4. Redirect to the new auction
      navigate(`/auction/${auction.id}`);

    } catch (error) {
      console.error("Auction creation error:", error);

      // Remove uploaded image if database insertion failed
      if (uploadedPath) {
        await supabase.storage
          .from("auction-images")
          .remove([uploadedPath]);
      }

      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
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

          <button
            type="submit"
            className="primary-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Publishing..." : "Publish Auction"}
          </button>

          {message && <p className="form-message">{message}</p>}
        </form>
      </main>

      <Footer />
    </>
  );
}

export default CreateAuction;
