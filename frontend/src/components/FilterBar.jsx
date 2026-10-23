function FilterBar({
  selectedCategory,
  onSelectCategory,
  showTax,
  setShowTax,
}) {
  const filters = [
    { icon: "fa-fire", name: "Trending" },
    { icon: "fa-mountain-city", name: "Iconic cities" },
    { icon: "fa-mountain", name: "Mountains" },
    { icon: "fa-fort-awesome", name: "Castels" },
    { icon: "fa-person-swimming", name: "Pools" },
    { icon: "fa-umbrella-beach", name: "Beach" },
    { icon: "fa-tents", name: "Camping" },
    { icon: "fa-wheat-awn", name: "Farms" },
    { icon: "fa-bed", name: "Rooms" },
    { icon: "fa-ship", name: "Boats" },
    { icon: "fa-tree", name: "Forests" },
    { icon: "fa-snowflake", name: "Arctic" },
  ];

  return (
    <div className="d-flex flex-wrap align-items-center gap-4 py-3 border-bottom">
      <div className="d-flex flex-wrap align-items-center gap-4">
        {filters.map((filter) => {
          const isSelected = selectedCategory === filter.name;

          return (
            <div
              key={filter.name}
              className={`text-center filter-item ${
                isSelected ? "active" : ""
              }`}
              style={{
                minWidth: "60px",
                cursor: "pointer",
                opacity: isSelected ? 1 : 0.65,
                borderBottom: isSelected
                  ? "2px solid #222"
                  : "2px solid transparent",
                paddingBottom: "4px",
                transition: "all 0.2s ease-in-out",
              }}
              onClick={() =>
                onSelectCategory(isSelected ? null : filter.name)
              }
            >
              <div>
                <i className={`fa-solid ${filter.icon} fs-5`}></i>
              </div>
              <p
                className="mb-0 mt-1"
                style={{
                  fontSize: "0.8rem",
                  fontWeight: isSelected ? 600 : 400,
                }}
              >
                {filter.name}
              </p>
            </div>
          );
        })}
      </div>

      {/* Tax Toggle */}
      <div className="ms-auto">
        <div
          className="form-check form-switch border rounded-pill px-3 py-2 d-flex align-items-center gap-2 shadow-sm"
          style={{ cursor: "pointer" }}
        >
          <input
            className="form-check-input ms-0"
            type="checkbox"
            id="checkNativeSwitch"
            checked={showTax}
            onChange={(e) => setShowTax(e.target.checked)}
            style={{ cursor: "pointer" }}
          />
          <label
            className="form-check-label mb-0"
            htmlFor="checkNativeSwitch"
            style={{ cursor: "pointer", fontSize: "0.85rem", fontWeight: 500 }}
          >
            Display taxes
          </label>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
