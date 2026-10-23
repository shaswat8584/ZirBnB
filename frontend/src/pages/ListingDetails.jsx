import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import ReviewCard from "../components/ReviewCard";
import { useAuth } from "../context/AuthContext";

function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const fetchListing = () => {
    api
      .get(`/listings/${id}`)
      .then((res) => {
        setListing(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching listing:", err);
        setError("Listing not found.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchListing();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      await api.post(`/listings/${id}/reviews`, {
        review: { rating, comment },
      });
      setComment("");
      setRating(5);
      fetchListing();
    } catch (err) {
      console.error("Error submitting review:", err);
      alert(err.response?.data?.message || "Failed to submit review");
    }
  };

  const handleDeleteListing = async () => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      try {
        await api.delete(`/listings/${id}`);
        navigate("/listings");
      } catch (err) {
        console.error("Error deleting listing:", err);
        alert(err.response?.data?.message || "Failed to delete listing");
      }
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      try {
        await api.delete(`/listings/${id}/reviews/${reviewId}`);
        fetchListing();
      } catch (err) {
        console.error("Error deleting review:", err);
        alert(err.response?.data?.message || "Failed to delete review");
      }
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

  if (error || !listing) {
    return <div className="alert alert-danger mt-4">{error || "Listing not found"}</div>;
  }

  const isOwner = currentUser && listing.owner && listing.owner._id === currentUser._id;
  const hasReviewed =
    currentUser &&
    listing.reviews?.some(
      (review) => review.author && review.author._id === currentUser._id
    );

  return (
    <>
      {/* Listing Title */}
      <div className="row mt-4">
        <div className="col-md-8 offset-md-2">
          <h3>{listing.title}</h3>
        </div>

        {/* Listing Card */}
        <div className="col-md-8 offset-md-2 mt-4">
          <div className="card show-card">
            <img
              src={
                listing.image?.url ||
                "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&auto=format&fit=crop&q=60"
              }
              className="card-img-top show-image"
              alt={listing.title}
              style={{ maxHeight: "400px", objectFit: "cover" }}
            />

            <div className="card-body">
              <p className="card-text">
                Owned by <i>{listing.owner?.username || "Host"}</i>
              </p>

              <p className="card-text">{listing.description}</p>

              <p className="card-text">
                <i className="fa-solid fa-tag"></i>{" "}
                &#8377;{listing.price?.toLocaleString("en-IN")} per night
              </p>

              <p className="card-text">
                <i className="fa-solid fa-location-dot"></i> {listing.location},{" "}
                {listing.country}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Edit / Delete */}
      {isOwner && (
        <div className="row mt-3">
          <div className="col-md-8 offset-md-2 d-flex gap-2">
            <Link to={`/listings/${listing._id}/edit`} className="btn btn-dark">
              Edit
            </Link>

            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDeleteListing}
            >
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Review Section */}
      <div className="row mt-4">
        {/* Leave Review */}
        {currentUser && !hasReviewed && (
          <div className="col-md-8 offset-md-2">
            <h4>Leave a Review</h4>

            <form
              onSubmit={handleReviewSubmit}
              className="mb-3 needs-validation"
              noValidate
            >
              <div className="mb-3 mt-3">
                <label htmlFor="rating" className="form-label">
                  Rating: {rating} stars
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  id="rating"
                  name="rating"
                  className="form-range"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                />
              </div>

              <div className="mb-3 mt-3">
                <label htmlFor="comment" className="form-label">
                  Comment
                </label>

                <textarea
                  name="comment"
                  id="comment"
                  className="form-control"
                  cols="30"
                  rows="4"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-outline-dark">
                Submit Review
              </button>
            </form>
          </div>
        )}

        {/* All Reviews */}
        <div className="col-md-8 offset-md-2 mt-3">
          <h4>All Reviews</h4>

          {(!listing.reviews || listing.reviews.length === 0) && (
            <p className="text-muted">No reviews yet. Be the first to leave one!</p>
          )}

          <div className="row g-3 review-grid mt-2">
            {listing.reviews?.map((review) => (
              <ReviewCard
                key={review._id}
                review={review}
                currentUser={currentUser}
                onDelete={handleDeleteReview}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default ListingDetails;
