function ReviewCard({ review, currentUser, onDelete }) {
  const isAuthor =
    currentUser &&
    review.author &&
    (review.author._id === currentUser._id || review.author === currentUser._id);

  return (
    <div className="col-12 col-md-6">
      <div className="card review-card h-100">
        <div className="card-body">
          <h5 className="card-title">
            @{review.author?.username || "Anonymous"}
          </h5>

          <p
            className="card-text starability-result"
            data-rating={review.rating}
          >
            Rated: {review.rating} stars
          </p>

          <p className="card-text">{review.comment}</p>

          {isAuthor && (
            <button
              className="btn btn-sm btn-dark"
              onClick={() => onDelete(review._id)}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReviewCard;
