import { Link } from "react-router-dom";

function ListingCard({ listing, showTax }) {
  const finalPrice = showTax
    ? Math.round(listing.price * 1.18)
    : listing.price;

  return (
    <div className="col">
      <Link
        to={`/listings/${listing._id}`}
        className="text-decoration-none text-dark"
      >
        <div
          className="card listing-card h-100 border-0 shadow-sm rounded-4 overflow-hidden"
          style={{ transition: "transform 0.2s, box-shadow 0.2s" }}
        >
          <img
            src={
              listing.image?.url ||
              "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&auto=format&fit=crop&q=60"
            }
            className="card-img-top"
            alt={listing.title}
            style={{ height: "17rem", objectFit: "cover" }}
          />

          <div className="card-body p-3">
            <h6 className="card-title fw-bold mb-1 text-truncate">
              {listing.title}
            </h6>
            <p className="text-muted small mb-2">
              {listing.location}, {listing.country}
            </p>
            <p className="card-text mb-0">
              <span className="fw-bold">
                &#8377;{finalPrice?.toLocaleString("en-IN")}
              </span>{" "}
              <span className="text-muted small">/ night</span>
              {showTax && (
                <span className="badge bg-secondary-subtle text-secondary border ms-2">
                  +18% GST
                </span>
              )}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default ListingCard;
