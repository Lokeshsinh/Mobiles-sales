import { useState, useEffect } from "react"
import "./FormPages.css"

function AddMobile({mobiles, setMobiles, brands }) {

 

  const [formData, setFormData] = useState({
    model: "",
    brand: "",
    price: "",
    quantity: "",
    storage: "",
    ram: "",
    color: "",
  })

  
  useEffect(() => {
    localStorage.setItem("mobiles", JSON.stringify(mobiles))
  }, [mobiles])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }



    const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.model || !formData.brand || !formData.price) {
      alert("Please fill all required fields");
      return;
    }

    if (isEditing) {
      const updatedMobiles = mobiles.map((m) =>
        m.id === editId ? { id: editId, ...formData } : m
      );

      setMobiles(updatedMobiles);
      localStorage.setItem("mobiles", JSON.stringify(updatedMobiles));

      setIsEditing(false);
      setEditId(null);
    } else {
      const newMobile = { id: Date.now(), ...formData };
      const updatedMobiles = [...mobiles, newMobile];

      setMobiles(updatedMobiles);
      localStorage.setItem("mobiles", JSON.stringify(updatedMobiles));
    }

    setFormData({
      model: "",
      brand: "",
      price: "",
      quantity: "",
      storage: "",
      ram: "",
      color: "",
    });
  };

  const totalMobilesValue = mobiles.reduce(
    (sum, mob) => sum + Number(mob.price || 0) * Number(mob.quantity || 0),
    0
  )

     const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

   const handleEdit = (mobile) => {
    setIsEditing(true);
    setEditId(mobile.id);
    setFormData({
      model: mobile.model,
      brand: mobile.brand,
      price: mobile.price,
      quantity: mobile.quantity,
      storage: mobile.storage,
      ram: mobile.ram,
      color: mobile.color,
    });
  };

  const handleDelete = (id) => {
    const updated = mobiles.filter((m) => m.id !== id);
    setMobiles(updated);
    localStorage.setItem("mobiles", JSON.stringify(updated));
  };


  return (
    <div className="form-container">
      <h2 style={{ marginLeft: "2rem" }}>Add Mobiles Dashboard</h2>
      <p style={{ marginLeft: "2rem" }}>Welcome TO Add Mobiles Dashboard</p>

      <div className="form-wrapper">
        <div className="form">
         <h3>{isEditing ? "Update Mobile" : "Add New Mobile"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Mobile Name</label>
                <input
                  type="text"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="Enter mobile name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Brand</label>
                <select name="brand" value={formData.brand} onChange={handleChange} required>
                  <option value="">Select a brand</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.name}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  required
                />
              </div>

              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Storage (GB)</label>
                <input
                  type="text"
                  name="storage"
                  value={formData.storage}
                  onChange={handleChange}
                  placeholder="e.g., 128GB"
                />
              </div>

              <div className="form-group">
                <label>RAM (GB)</label>
                <input
                  type="text"
                  name="ram"
                  value={formData.ram}
                  onChange={handleChange}
                  placeholder="e.g., 6GB"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Color</label>
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  placeholder="Enter color"
                />
              </div>
            </div>

              <button type="submit" className="btn btn-primary">
              {isEditing ? "Update Mobile" : "+ Add Mobile"}
            </button>
              {editId && (
              <button
                type="button"
                onClick={() => {
                  setEditId(null);
                  setFormData({ mobile: "", brand: "", quantity: "", price:"", storage:"", ram:"", color:"", brand:"" });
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
          <h3>Mobiles List</h3>
          {mobiles.length > 0 ? (
  <>
    <div className="investment-summary">
      Total Value: <strong>₹{totalMobilesValue}</strong>
    </div>

    <div className="data-table">
      <div className="table-header">
        <div>Mobile Name</div>
        <div>Brand</div>
        <div>Price</div>
        <div>Quantity</div>
        <div>Storage</div>
        <div>RAM</div>
        <div>Color</div>
        <div>Action</div>   
      </div>

      {mobiles.map((mobile) => (
        <div key={mobile.id} className="table-row">
          <div>{mobile.model}</div>
          <div>{mobile.brand}</div>
          <div className="amount">₹{mobile.price}</div>
          <div>{mobile.quantity}</div>
          <div>{mobile.storage}</div>
          <div>{mobile.ram}</div>
          <div>{mobile.color}</div>

          <div>
            <span className="icon edit" onClick={() => handleEdit(mobile)}>✏️</span>
                      <span className="icon delete" onClick={() => handleDelete(mobile.id)}>🗑️</span>
          </div>
        </div>
      ))}
    </div>
  </>
) : (
  <p className="empty-message">No mobiles added yet. Create one to get started.</p>
)}

        </div>
      </div>
    </div>
  )
}

export default AddMobile


