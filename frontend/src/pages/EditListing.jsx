import { useState } from "react";

function EditListing() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    country: "",
    location: "",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("listing[title]", formData.title);
    data.append("listing[description]", formData.description);
    data.append("listing[price]", formData.price);
    data.append("listing[country]", formData.country);
    data.append("listing[location]", formData.location);

    if (image) {
      data.append("listing[image]", image);
    }

    console.log(formData);
    console.log(image);

    // Later:
    // axios.put(`http://localhost:3000/api/listings/${id}`, data);
  };

  return (
    <div className="row mt-4">
      <div className="col-md-8 offset-md-2">
        <h3>Edit Listing</h3>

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
                src=""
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

          <button type="submit" className="btn btn-dark up-btn mt-3">
            Update Listing
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditListing;
