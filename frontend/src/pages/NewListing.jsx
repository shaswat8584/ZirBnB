import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function NewListing() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    country: "",
    location: "",
  });

  const [image, setImage] = useState(null);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const data = new FormData();
    data.append("listing[title]", formData.title);
    data.append("listing[description]", formData.description);
    data.append("listing[price]", formData.price);
    data.append("listing[country]", formData.country);
    data.append("listing[location]", formData.location);

    if (image) {
      data.append("listing[image]", image);
    }

    try {
      const res = await api.post("/listings", data);
      navigate(`/listings/${res.data.listing._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create listing.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="row mt-4">
      <div className="col-md-8 offset-md-2">
        {error && <div className="alert alert-danger">{error}</div>}
        <form
          onSubmit={handleSubmit}
          className="needs-validation"
          noValidate
          encType="multipart/form-data"
        >
          <h3>Add New Listing</h3>

          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Title:
            </label>

            <input
              type="text"
              name="title"
              placeholder="Title"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <div className="invalid-feedback">
              Please enter a title for your listing.
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Description:
            </label>

            <textarea
              name="description"
              placeholder="Description"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <div className="invalid-feedback">
              Please enter a description for your listing.
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="image" className="form-label">
              Upload Image:
            </label>

            <input
              type="file"
              name="image"
              className="form-control"
              onChange={handleImageChange}
            />
          </div>

          <div className="row">
            <div className="mb-3 col-md-4">
              <label htmlFor="price" className="form-label">
                Price:
              </label>

              <input
                type="number"
                name="price"
                placeholder="Price"
                className="form-control"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3 col-md-8">
              <label htmlFor="country" className="form-label">
                Country:
              </label>

              <input
                type="text"
                name="country"
                placeholder="Country"
                className="form-control"
                value={formData.country}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="location" className="form-label">
              Location:
            </label>

            <input
              type="text"
              name="location"
              placeholder="Location"
              className="form-control"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark add-btn mt-3"
            disabled={submitting}
          >
            {submitting ? "Adding..." : "Add Listing"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewListing;
