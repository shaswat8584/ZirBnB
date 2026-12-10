import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api, { DEFAULT_LISTING_IMAGE } from "../services/api";

function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    country: "",
    location: "",
  });

  const [currentImage, setCurrentImage] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api
      .get(`/listings/${id}/edit`)
      .then((res) => {
        const l = res.data;
        setFormData({
          title: l.title || "",
          description: l.description || "",
          price: l.price ?? "",
          country: l.country || "",
          location: l.location || "",
        });
        setCurrentImage(l.image?.url || DEFAULT_LISTING_IMAGE);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Failed to load listing.");
        setLoading(false);
      });
  }, [id]);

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
      await api.put(`/listings/${id}`, data);
      navigate(`/listings/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update listing.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-danger" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="row mt-4">
      <div className="col-md-8 offset-md-2">
        <h3>Edit Listing</h3>
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} encType="multipart/form-data">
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
            />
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
            />
          </div>

          <div>
            <label className="form-label">Current Image:</label>

            <div>
              <img
                src={currentImage || DEFAULT_LISTING_IMAGE}
                alt="Current Image"
                className="img-thumbnail"
                style={{ maxWidth: "200px" }}
              />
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
            className="btn btn-dark up-btn mt-3"
            disabled={submitting}
          >
            {submitting ? "Updating..." : "Update Listing"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditListing;
