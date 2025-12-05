import { useState, useEffect } from "react";
import "./FormPages.css"; 
function AddInvestors({ investors, setInvestors }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    investmentAmount: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("investors", JSON.stringify(investors));
  }, [investors]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.investmentAmount) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
     
      setInvestors((prev) =>
        prev.map((inv) => (inv.id === editId ? { ...inv, ...formData } : inv))
      );
      setEditId(null);
    } else {

      const newInvestor = { id: Date.now(), ...formData };
      setInvestors((prev) => [...prev, newInvestor]);
    }

    setFormData({ name: "", email: "", phone: "", investmentAmount: "" });
  };


  const handleDelete = (id) => {
    setInvestors((prev) => prev.filter((inv) => inv.id !== id));
  };

  const handleEdit = (inv) => {
    setEditId(inv.id);
    setFormData({
      name: inv.name,
      email: inv.email,
      phone: inv.phone,
      investmentAmount: inv.investmentAmount,
    });
  };

  const totalInvestment = investors.reduce(
    (sum, inv) => sum + Number(inv.investmentAmount || 0),
    0
  );

  return (
    <div className="form-container">
      <h1 style={{ marginLeft: "2rem" }}>Investors Dashboard</h1>
      <p style={{ marginLeft: "2rem" }}>Welcome to Investors Dashboard</p>

      <div className="form-wrapper">
        <div className="form">
          <h2>{editId ? "Edit Investor" : "Add New Investor"}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Investor Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter investor name"
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone"
                />
              </div>

              <div className="form-group">
                <label>Investment Amount ($)</label>
                <input
                  type="number"
                  name="investmentAmount"
                  value={formData.investmentAmount}
                  onChange={handleChange}
                  placeholder="Enter amount"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              {editId ? "Update Investor" : "+ Add Investor"}
            </button>

            {editId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setEditId(null);
                  setFormData({ name: "", email: "", phone: "", investmentAmount: "" });
                }}
                style={{ marginLeft: "10px" }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        {/* TABLE */}
        <div className="data-section">
          <h3>Investors List</h3>

          {investors.length > 0 ? (
            <>
              <div className="investment-summary">
                Total Investment: <strong>${totalInvestment.toFixed(2)}</strong>
              </div>

              <div className="data-table1">
                <div className="table-header1">
                  <div>Name</div>
                  <div>Email</div>
                  <div>Phone</div>
                  <div>Amount ($)</div>
                  <div>Actions</div>
                </div>

                {investors.map((inv) => (
                  <div key={inv.id} className="table-row1">
                    <div>{inv.name}</div>
                    <div>{inv.email}</div>
                    <div>{inv.phone}</div>
                    <div className="amount">${inv.investmentAmount}</div>
                    <div className="action-icons">

                      {/* EDIT BUTTON */}
                      <span className="icon edit" onClick={() => handleEdit(inv)}>✏️</span>

                      {/* DELETE BUTTON */}
                      <span className="icon delete" onClick={() => handleDelete(inv.id)}>🗑️</span>

                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="empty-message">No investors added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AddInvestors;
