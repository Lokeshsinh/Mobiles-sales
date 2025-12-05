
import { useState,useEffect } from "react"
import "./FormPages.css"
import { use } from "react"

function AddSales({ sales, setSales, mobiles, investors,setMobiles }) {
  const [formData, setFormData] = useState({
    mobileId: "",
    investorId: "",
    quantity: "",
    price: "",
  })
  useEffect(() => {
    localStorage.setItem("sales", JSON.stringify(sales))
  }, [sales])

  useEffect(() => {
    localStorage.setItem("mobiles", JSON.stringify(mobiles))
  }, [mobiles])
  
  useEffect(() => {
    localStorage.setItem("investors", JSON.stringify(investors))
  },[investors])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

     const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);


//   e.preventDefault();

//   if (
//     formData.mobileId === "" ||
//     formData.investorId === "" ||
//     formData.quantity === "" ||
//     formData.price === ""
//   ) {
//     alert("Please fill all the fields");
//     return;
//   }

//   const selectedMobile = mobiles.find(
//     m => m.id === Number(formData.mobileId)
//   );

//   if (!selectedMobile) {
//     alert("Mobile not found");
//     return;
//   }

//   const selectedQty = Number(formData.quantity);

//   if (selectedMobile.quantity === 0) {
//     alert("Mobile already Sold Out");
//     return;
//   }

//   if (selectedQty > selectedMobile.quantity) {
//     alert(`Only ${selectedMobile.quantity} quantity left`);
//     return;
//   }

//   // ---------------- Add Sale ----------------
//   const newSale = {
//     id: Date.now(),
//     ...formData,
//   };

//   setSales(prev => {
//     const updatedSales = [...prev, newSale];
//     localStorage.setItem("sales", JSON.stringify(updatedSales));
//     return updatedSales;
//   });

//   // ---------------- Update Mobile Quantity ----------------
//   const updatedMobiles = mobiles.map(m => {
//     if (m.id === Number(formData.mobileId)) {
//       return {
//         ...m,
//         quantity: m.quantity - selectedQty,
//       };
//     }
//     return m;
//   });

//   setMobiles(updatedMobiles);
//   localStorage.setItem("mobiles", JSON.stringify(updatedMobiles));

//   // ---------------- Reset ----------------
//   setFormData({
//     mobileId: "",
//     investorId: "",
//     quantity: "",
//     price: "",
//   });
// };
const handleEdit = (sale) => {
  setIsEditing(true);
  setEditId(sale.id);

  setFormData({
    mobileId: sale.mobileId,
    investorId: sale.investorId,
    quantity: sale.quantity,
    price: sale.price,
  });
};

const handleSubmit = (e) => {
  e.preventDefault();

  if (
    formData.mobileId === "" ||
    formData.investorId === "" ||
    formData.quantity === "" ||
    formData.price === ""
  ) {
    alert("Please fill all the fields");
    return;
  }

  if (isEditing) {
    const updatedSales = sales.map((sale) =>
      sale.id === editId ? { ...sale, ...formData } : sale
    );

    setSales(updatedSales);
    localStorage.setItem("sales", JSON.stringify(updatedSales));

    setIsEditing(false);
    setEditId(null);

    setFormData({
      mobileId: "",
      investorId: "",
      quantity: "",
      price: "",
    });

    return;

  }

  const selectedMobile = mobiles.find(
    m => m.id === Number(formData.mobileId)
  );

  if (!selectedMobile) {
    alert("Mobile not found");
    return;
  }

  const selectedQty = Number(formData.quantity);

  if (selectedMobile.quantity === 0) {
    alert("Mobile already Sold Out");
    return;
  }

  if (selectedQty > selectedMobile.quantity) {
    alert(`Only ${selectedMobile.quantity} quantity left`);
    return;
  }

  const newSale = {
    id: Date.now(),
    ...formData,
  };

  setSales((prev) => {
    const updatedSales = [...prev, newSale];
    localStorage.setItem("sales", JSON.stringify(updatedSales));
    return updatedSales;
  });

  const updatedMobiles = mobiles.map((m) =>
    m.id === Number(formData.mobileId)
      ? { ...m, quantity: m.quantity - selectedQty }
      : m
  );

  setMobiles(updatedMobiles);
  localStorage.setItem("mobiles", JSON.stringify(updatedMobiles));

  setFormData({
    mobileId: "",
    investorId: "",
    quantity: "",
    price: "",
  });
};

//     setSales((prev) => prev.filter((sale) => sale.id !== id));
//   };

// const handleEdit = (sale) => {
//   setIsEditing(true);
//   setEditId(sale.id);
//   setFormData({
//     mobileId: Number(sale.mobileId),
//     investorId: Number(sale.investorId),
//     quantity: Number(sale.quantity),
//     price: Number(sale.price),
//   });
// };

// const handleSubmit = (e) => {
//   e.preventDefault();

//   const { mobileId, investorId, quantity, price } = formData;

//   if (!mobileId || !investorId || !quantity || !price) {
//     alert("Please fill all the fields");
//     return;
//   }

//   const selectedQty = Number(quantity);

//   if (isEditing && editId !== null) {
//     const oldSale = sales.find(s => s.id === editId);
//     const oldMobileId = Number(oldSale.mobileId);
//     const oldQty = Number(oldSale.quantity);

//     // Restore quantity to old mobile
//     let tempMobiles = mobiles.map(m =>
//       m.id === oldMobileId ? { ...m, quantity: m.quantity + oldQty } : m
//     );

//     // Check if new mobile has enough quantity
//     const targetMobile = tempMobiles.find(m => m.id === mobileId);
//     if (!targetMobile) {
//       alert("Mobile not found");
//       return;
//     }
//     if (targetMobile.quantity < selectedQty) {
//       alert(`Only ${targetMobile.quantity} quantity available`);
//       return;
//     }

//     // Subtract new quantity
//     tempMobiles = tempMobiles.map(m =>
//       m.id === mobileId ? { ...m, quantity: m.quantity - selectedQty } : m
//     );

//     setMobiles(tempMobiles);
//     localStorage.setItem("mobiles", JSON.stringify(tempMobiles));

//     const updatedSales = sales.map(s =>
//       s.id === editId
//         ? { ...s, mobileId, investorId, quantity: selectedQty, price: Number(price) }
//         : s
//     );

//     setSales(updatedSales);
//     localStorage.setItem("sales", JSON.stringify(updatedSales));

//     setIsEditing(false);
//     setEditId(null);
//     setFormData({ mobileId: "", investorId: "", quantity: "", price: "" });
//     alert("Sale updated successfully!");
//     return;
//   }

//   // --------- ADD MODE ---------
//   const selectedMobile = mobiles.find(m => m.id === mobileId);
//   if (!selectedMobile) {
//     alert("Mobile not found");
//     return;
//   }
//   if (selectedMobile.quantity === 0) {
//     alert("Mobile already Sold Out");
//     return;
//   }
//   if (selectedQty > selectedMobile.quantity) {
//     alert(`Only ${selectedMobile.quantity} quantity left`);
//     return;
//   }

//   const newSale = { id: Date.now(), mobileId, investorId, quantity: selectedQty, price: Number(price) };

//   setSales(prev => {
//     const updatedSales = [...prev, newSale];
//     localStorage.setItem("sales", JSON.stringify(updatedSales));
//     return updatedSales;
//   });

//   const updatedMobiles = mobiles.map(m =>
//     m.id === mobileId ? { ...m, quantity: m.quantity - selectedQty } : m
//   );

//   setMobiles(updatedMobiles);
//   localStorage.setItem("mobiles", JSON.stringify(updatedMobiles));

//   setFormData({ mobileId: "", investorId: "", quantity: "", price: "" });
// };

// const handleDelete = (id) => {
//   const saleToDelete = sales.find(s => s.id === id);
//   if (saleToDelete) {
//     // Restore mobile quantity
//     const updatedMobiles = mobiles.map(m =>
//       m.id === saleToDelete.mobileId
//         ? { ...m, quantity: m.quantity + Number(saleToDelete.quantity) }
//         : m
//     );
//     setMobiles(updatedMobiles);
//     localStorage.setItem("mobiles", JSON.stringify(updatedMobiles));
//   }

//   const updatedSales = sales.filter(s => s.id !== id);
//   setSales(updatedSales);
//   localStorage.setItem("sales", JSON.stringify(updatedSales));
// };
const handleDelete = (id) => {
  const updated = sales.filter((sale) => sale.id !== id);
  setSales(updated);
  localStorage.setItem("sales", JSON.stringify(updated));
};

  return (
    <div className="form-container">
      <h2 style={{ marginLeft: "2rem" }}>Mobile Sales Dashboard</h2>
      <p style={{ marginLeft: "1.5rem" }}>Welcome TO Mobile Sales Dashboard</p>

      <div className="form-wrapper">

       
        <div className="form">
          <h3>Add Sale</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Select Mobile</label>
                <select name="mobileId" value={formData.mobileId} onChange={handleChange} required>
                  <option value="">Choose a mobile</option>
                  {mobiles.map((mobile) => (
                    <option key={mobile.id} value={mobile.id}>
                      {mobile.model}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Select Investor</label>
                <select name="investorId" value={formData.investorId} onChange={handleChange} required>
                  <option value="">Choose an investor</option>
                  {investors.map((investor) => (
                    <option key={investor.id} value={investor.id}>
                      {investor.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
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

              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  step="0.01"
                  required
                />
              </div>
            </div>

         <button type="submit" className="btn btn-primary">
  {isEditing ? "Update Sale" : "+ Add Sale"}
</button>

{isEditing && (
  <button
    type="button"
    onClick={() => {
      setIsEditing(false);
      setEditId(null);
      setFormData({
        mobileId: "",
        investorId: "",
        quantity: "",
        price: "",
      });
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
          <h3>Sales Records</h3>

          {sales.length > 0 ? (
            <div className="data-table">
              <div className="table-header">
                <div>Mobile</div>
                <div>Investor</div>
                <div>Quantity</div>
                <div>Price</div>
                <div>Total</div>
                <div>Action</div>
              </div>

              {sales.map((sale) => {
                const mobile = mobiles.find((m) => m.id === Number(sale.mobileId))
                const investor = investors.find((i) => i.id === Number(sale.investorId))

                const total = Number(sale.quantity) * Number(sale.price)

                return (
                  <div key={sale.id} className="table-row">
                    <div>{mobile?.model || "N/A"}</div>
                    <div>{investor?.name || "N/A"}</div>
                    <div>{sale.quantity}</div>
                    <div>₹{sale.price}</div>
                    <div className="amount">₹{total.toFixed(2)}</div>
                    <div>
                        <span className="icon edit" onClick={() => handleEdit(sale)}>✏️</span>
                      <span className="icon delete" onClick={() => handleDelete(sale.id)}>🗑️</span>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="empty-message">No sales records yet. Add one to get started.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default AddSales
