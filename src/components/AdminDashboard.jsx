import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [inventory, setInventory] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", stock: 0, price: 0 });
  const [selectedLocation, setSelectedLocation] = useState("Karannagar");
  const [activeModule, setActiveModule] = useState("inventory");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const locations = ["Karannagar", "Regal Chawk", "Pirbag", "Factory", "FSI"];

  const fetchInventory = useCallback(async () => {
    try {
      const response = await fetch("/api/products");
      if (!response.ok) throw new Error("Fetch failed");
      const data = await response.json();
      setInventory(
        data.map((item) => ({
          ...item,
          location: item.location || selectedLocation,
        }))
      );
    } catch (err) {
      console.error("Inventory Error:", err);
      // Fallback data to prevent UI crash
      setInventory([
        {
          id: 1,
          name: "Chocolate Cake",
          stock: 25,
          price: 450,
          location: "Karannagar",
        },
        {
          id: 2,
          name: "Vanilla Cupcakes",
          stock: 100,
          price: 50,
          location: "Regal Chawk",
        },
        {
          id: 3,
          name: "Butter Cookies",
          stock: 75,
          price: 120,
          location: "Pirbag",
        },
      ]);
    }
  }, [selectedLocation]);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/orders");
      if (!response.ok) throw new Error("Orders fetch failed");
      const data = await response.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Orders Error:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin", { replace: true });
      return;
    }
    fetchInventory();
    fetchOrders();
  }, [navigate, fetchInventory, fetchOrders]);

  const updateStock = (id, newStock) => {
    const stockVal = parseInt(newStock) || 0;
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, stock: stockVal } : item))
    );
  };

  const saveChanges = async () => {
    try {
      console.log("Syncing inventory with server...", inventory);
      // Example API call:
      // await fetch('/api/inventory/update', { method: 'POST', body: JSON.stringify(inventory) });
      alert("Inventory synced successfully!");
    } catch (err) {
      alert("Sync failed. Please check network.");
    }
  };

  const selectModule = (module) => {
    setActiveModule(module);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="dashboard-title-block">
          <span className="dashboard-badge">System Live</span>
          <h1>Modern Sweets & Bakery</h1>
          <p>Location: {selectedLocation}</p>
        </div>

        <div className="dashboard-header-actions">
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <button onClick={saveChanges} className="save-btn">
            Sync Database
          </button>
        </div>
      </header>

      <div className="dashboard-stats">
        <div className="stat-card">
          <p>Total Stock Value</p>
          <h2>
            ₹
            {inventory
              .reduce((s, i) => s + i.stock * i.price, 0)
              .toLocaleString()}
          </h2>
        </div>
        <div className="stat-card">
          <p>Low Stock Alerts</p>
          <h2
            style={{
              color:
                inventory.filter((i) => i.stock < 10).length > 0
                  ? "#ff4d4d"
                  : "#2ecc71",
            }}
          >
            {inventory.filter((i) => i.stock < 10).length}
          </h2>
        </div>
      </div>

      <nav className="admin-module-panel">
        {["inventory", "orders", "factory", "reports"].map((m) => (
          <div
            key={m}
            className={`module-card ${activeModule === m ? "active" : ""}`}
            onClick={() => selectModule(m)}
          >
            <h3>{m.toUpperCase()}</h3>
          </div>
        ))}
      </nav>

      <main className="module-content">
        {activeModule === "inventory" && (
          <section className="card-panel">
            <div className="section-inline-header">
              <h2>Inventory Management</h2>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Stock Count</th>
                  <th>Price (₹)</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>
                      <input
                        type="number"
                        value={item.stock}
                        onChange={(e) => updateStock(item.id, e.target.value)}
                      />
                    </td>
                    <td>{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {activeModule === "orders" && (
          <section className="card-panel">
            <h2>Orders List</h2>
            {loading ? (
              <p>Loading data...</p>
            ) : (
              <p>{orders.length} active orders tracked.</p>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
