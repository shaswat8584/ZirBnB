import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import FilterBar from "../components/FilterBar";
import ListingCard from "../components/ListingCard";

const categoryKeywords = {
  Trending: ["luxury", "beach", "villa", "modern", "pool", "view"],
  "Iconic cities": ["city", "mumbai", "apartment", "urban", "town"],
  Mountains: ["mountain", "manali", "shimla", "cottage", "hill", "chalet"],
  Castels: ["castle", "castel", "haveli", "heritage", "palace", "udaipur", "royal"],
  Pools: ["pool", "swimming", "jaipur"],
  Beach: ["beach", "ocean", "sea", "goa", "pondicherry", "shore"],
  Camping: ["camp", "camping", "cabin", "tent", "forest"],
  Farms: ["farm", "farmstay", "countryside", "punjab", "nature"],
  Rooms: ["room", "apartment", "mumbai"],
  Boats: ["boat", "ship", "lake", "ocean", "pondicherry"],
  Forests: ["forest", "cabin", "shimla", "wood", "trees"],
  Arctic: ["arctic", "snow", "chalet", "winter", "gulmarg", "ice"],
};

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = (searchParams.get("q") || "").trim().toLowerCase();
  const [showTax, setShowTax] = useState(false);
  const [allListings, setAllListings] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/listings")
      .then((res) => {
        setAllListings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching listings:", err);
        setError("Failed to load listings. Please try again later.");
        setLoading(false);
      });
  }, []);

  // Filter listings based on selectedCategory and search query
  const displayedListings = allListings.filter((listing) => {
    const text = `${listing.title} ${listing.description} ${listing.location} ${listing.country}`.toLowerCase();
    if (searchQuery && !text.includes(searchQuery)) return false;
    if (!selectedCategory) return true;

    if (
      listing.category &&
      listing.category.toLowerCase() === selectedCategory.toLowerCase()
    ) {
      return true;
    }

    const keywords = categoryKeywords[selectedCategory] || [
      selectedCategory.toLowerCase(),
    ];
    return keywords.some((kw) => text.includes(kw));
  });

  return (
    <>
      {/* Category Filters & Tax Toggle */}
      <FilterBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        showTax={showTax}
        setShowTax={setShowTax}
      />

      {/* Heading with Clear Filter option */}
      <div className="d-flex justify-content-between align-items-center mb-4 mt-4">
        <h4 className="fw-bold mb-0">
          {selectedCategory ? `${selectedCategory} Stays` : "All Listings"}
          {(selectedCategory || searchQuery) && (
            <span className="badge bg-secondary-subtle text-secondary ms-2 fs-6">
              {displayedListings.length}
            </span>
          )}
        </h4>

        {(selectedCategory || searchQuery) && (
          <button
            className="btn btn-sm btn-outline-dark rounded-pill px-3"
            onClick={() => {
              setSelectedCategory(null);
              if (searchQuery) setSearchParams({});
            }}
          >
            <i className="fa-solid fa-xmark me-1"></i> Clear filter
          </button>
        )}
      </div>

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-danger" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Empty State when no listings match */}
      {!loading && !error && displayedListings.length === 0 && (
        <div className="text-center my-5 py-5 border rounded-4 bg-light">
          <h5>No stays found for &quot;{selectedCategory}&quot;</h5>
          <p className="text-muted">
            Try selecting another category or clear the filter.
          </p>
          <button
            className="btn btn-dark rounded-pill px-4"
            onClick={() => setSelectedCategory(null)}
          >
            Show All Listings
          </button>
        </div>
      )}

      {/* Listings Grid */}
      {!loading && !error && displayedListings.length > 0 && (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
          {displayedListings.map((listing) => (
            <ListingCard
              key={listing._id}
              listing={listing}
              showTax={showTax}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default Home;
