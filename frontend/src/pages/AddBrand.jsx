import { useState, useEffect } from "react";
import "./FormPages.css";

function AddBrand({ brands, setBrands }) {
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    website: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("brands", JSON.stringify(brands));
  }, [brands]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.country || !formData.website) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setBrands((prev) =>
        prev.map((b) => (b.id === editId ? { ...b, ...formData } : b))
      );
      setEditId(null);
    } else {
      const newBrand = { id: Date.now(), ...formData };
      setBrands((prev) => [...prev, newBrand]);
    }

    setFormData({ name: "", country: "", website: "" });
  };

  const handleEdit = (brand) => {
    setEditId(brand.id);
    setFormData({
      name: brand.name,
      country: brand.country,
      website: brand.website,
    });
  };

  const handleDelete = (id) => {
    setBrands((prev) => prev.filter((brand) => brand.id !== id));
  };

  return (
    <div className="form-container">
      <h1 style={{ marginLeft: "2rem" }}>Brands Dashboard</h1>
      <p style={{ marginLeft: "2rem" }}>Welcome to Brands Dashboard</p>

      <div className="form-wrapper">
        <div className="form">
          <h3>{editId ? "Edit Brand" : "Add New Brand"}</h3>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Brand Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter brand name"
                />
              </div>

              <div className="form-group">
                <label>Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Enter country"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Website</label>
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="Enter website"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              {editId ? "Update Brand" : "+ Add Brand"}
            </button>

            {editId && (
              <button
                type="button"
                onClick={() => {
                  setEditId(null);
                  setFormData({ name: "", country: "", website: "" });
                }}
                className="btn btn-secondary"
                style={{ marginLeft: "10px" }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>
        <div className="data-section">
          <h2>Brands List</h2>

          {brands.length > 0 ? (
            <div className="brand-list">
              {brands.map((brand) => (
                <div key={brand.id} className="brand-card">
                  <h4>{brand.name}</h4>
                  <p>Country: {brand.country}</p>
                  <p>Website: {brand.website}</p>

                  <div className="brand-actions">
                    <button className="edit-btn" onClick={() => handleEdit(brand)}>
                       Edit
                    </button>

                  
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(brand.id)}
                    >
                       Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-message">No brands added yet. Create one to get started.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AddBrand;
