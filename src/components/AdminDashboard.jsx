import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard() {
  const [inventory, setInventory] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', stock: 0, price: 0 });
  const [selectedLocation, setSelectedLocation] = useState('Karannagar');
  const [activeModule, setActiveModule] = useState('inventory');
  const [factoryInventory, setFactoryInventory] = useState([
    { id: 1, name: 'Flour Bags', quantity: 120, unit: 'kg' },
    { id: 2, name: 'Sugar', quantity: 80, unit: 'kg' },
    { id: 3, name: 'Butter', quantity: 40, unit: 'kg' },
    { id: 4, name: 'Yeast', quantity: 18, unit: 'kg' },
    { id: 5, name: 'Packaging Boxes', quantity: 500, unit: 'pcs' },
  ]);
  const [purchaseOrders, setPurchaseOrders] = useState([
    { id: 101, vendor: 'Fresh Mills', item: 'Flour Bags', amount: 120, status: 'Received' },
    { id: 102, vendor: 'Sweet Sugar Co.', item: 'Sugar', amount: 80, status: 'Pending' },
    { id: 103, vendor: 'Butter Hub', item: 'Butter', amount: 40, status: 'In Transit' },
  ]);
  const [boxInventory, setBoxInventory] = useState([
    { id: 1, type: 'Standard Box', stock: 300 },
    { id: 2, type: 'Gift Box', stock: 140 },
    { id: 3, type: 'Premium Box', stock: 85 },
  ]);
  const [loading, setLoading] = useState(true);
  const [reportVisible, setReportVisible] = useState(false);
  const [reportData, setReportData] = useState(null);
  const navigate = useNavigate();

  const locations = ['Karannagar', 'Regal Chawk', 'Pirbag', 'Factory', 'FSI'];

  const selectModule = (module) => {
    setActiveModule(module);
    const section = document.getElementById(module);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin', { replace: true });
      return;
    }
    fetchInventory();
    fetchOrders();
  }, [navigate]);

  const fetchInventory = async () => {
    try {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Failed to fetch inventory');
      const data = await response.json();
      setInventory(data.map(item => ({ ...item, stock: 10, location: selectedLocation }))); // Add stock and location
    } catch (err) {
      console.error('Error fetching inventory:', err);
      // Fallback
      setInventory([
        { id: 1, name: 'Chocolate Cake', stock: 25, price: 450, location: 'Karannagar' },
        { id: 2, name: 'Vanilla Cupcakes', stock: 100, price: 50, location: 'Regal Chawk' },
        { id: 3, name: 'Butter Cookies', stock: 75, price: 120, location: 'Pirbag' },
        { id: 4, name: 'Croissants', stock: 50, price: 80, location: 'Factory' },
        { id: 5, name: 'Brownies', stock: 30, price: 200, location: 'FSI' },
        { id: 6, name: 'Donuts', stock: 80, price: 60, location: 'Karannagar' },
      ]);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders');
      if (!response.ok) throw new Error('Failed to fetch orders');
      const data = await response.json();
      setOrders(data);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const totalValue = inventory.reduce((sum, item) => sum + (item.stock * item.price), 0);
  const lowStockCount = inventory.filter(item => item.stock < 10).length;
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const completedOrders = orders.filter(order => order.status === 'completed').length;
  const productsCount = inventory.length;

  const updateStock = (id, newStock) => {
    setInventory(inventory.map(item =>
      item.id === id ? { ...item, stock: parseInt(newStock) } : item
    ));
  };

  const updatePrice = (id, newPrice) => {
    setInventory(inventory.map(item =>
      item.id === id ? { ...item, price: parseFloat(newPrice) } : item
    ));
  };

  const addNewItem = () => {
    if (newItem.name && newItem.stock >= 0 && newItem.price > 0) {
      const newId = Math.max(...inventory.map(item => item.id)) + 1;
      setInventory([...inventory, { ...newItem, id: newId, location: selectedLocation }]);
      setNewItem({ name: '', stock: 0, price: 0 });
    }
  };

  const removeItem = (id) => {
    setInventory(inventory.filter(item => item.id !== id));
  };

  const saveChanges = () => {
    // In a real app, this would save to backend
    alert('Inventory changes saved successfully!');
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error('Failed to update order status');

      const updatedOrder = await response.json();
      setOrders(prevOrders => prevOrders.map(order => order.id === updatedOrder.id ? updatedOrder : order));
    } catch (err) {
      console.error('Error updating order status:', err);
      alert('Unable to update order status at this time.');
    }
  };

  const exportInventory = () => {
    // Create CSV content
    const csvContent = [
      ['ID', 'Name', 'Location', 'Stock', 'Price'],
      ...inventory.map(item => [item.id, item.name, item.location || selectedLocation, item.stock, item.price])
    ].map(row => row.join(',')).join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventory.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const generateReport = () => {
    const totalValue = inventory.reduce((sum, item) => sum + (item.stock * item.price), 0);
    const lowStockItems = inventory.filter(item => item.stock < 10);
    const pendingOrders = orders.filter(order => order.status === 'pending').length;
    const completedOrders = orders.filter(order => order.status === 'completed').length;
    const totalOrders = orders.length;

    const report = {
      totalItems: inventory.length,
      totalValue,
      lowStockItems,
      totalOrders,
      pendingOrders,
      completedOrders,
      generatedAt: new Date().toLocaleString(),
    };

    setReportData(report);
    setReportVisible(true);
  };

  const downloadReport = () => {
    if (!reportData) return;

    const rows = [
      ['Metric', 'Value'],
      ['Total Items', reportData.totalItems],
      ['Total Inventory Value', `₹${reportData.totalValue}`],
      ['Total Orders', reportData.totalOrders],
      ['Pending Orders', reportData.pendingOrders],
      ['Completed Orders', reportData.completedOrders],
      ['Generated At', reportData.generatedAt]
    ];

    const lowStockRows = reportData.lowStockItems.map(item => [item.name, item.stock]);
    const csv = rows.map(row => row.join(',')).join('\n') + '\n\nLow Stock Items\n' + ['Product,Stock', ...lowStockRows.map(row => row.join(','))].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bakery-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="dashboard-title-block">
          <span className="dashboard-badge">Admin Portal</span>
          <h1>Modern Sweets & Bakery</h1>
          <p>Manage inventory, orders, branches, and reports from one modern SaaS-style control panel.</p>
        </div>
        <div className="dashboard-header-actions">
          <div className="location-selector">
            <label htmlFor="location-select">Branch</label>
            <select
              id="location-select"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
          <div className="dashboard-buttons">
            <button onClick={saveChanges} className="save-btn">Save</button>
            <button onClick={exportInventory} className="export-btn">Export</button>
          </div>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <p className="stat-label">Total Products</p>
          <h2>{productsCount}</h2>
          <span>Active inventory items</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">Inventory Value</p>
          <h2>₹{totalValue.toLocaleString()}</h2>
          <span>Estimated stock worth</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">Pending Orders</p>
          <h2>{pendingOrders}</h2>
          <span>Need action</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">Low Stock</p>
          <h2>{lowStockCount}</h2>
          <span>Products under 10 units</span>
        </div>
      </div>

      <div className="admin-module-panel">
        <div
          className={`module-card ${activeModule === 'inventory' ? 'active' : ''}`}
          onClick={() => selectModule('inventory')}
        >
          <div className="module-icon">📦</div>
          <h3>Inventory</h3>
          <p>Manage stock, prices and product listings.</p>
        </div>
        <div
          className={`module-card ${activeModule === 'orders' ? 'active' : ''}`}
          onClick={() => selectModule('orders')}
        >
          <div className="module-icon">🧾</div>
          <h3>Orders</h3>
          <p>Track new orders and update shipment status.</p>
        </div>
        <div
          className={`module-card ${activeModule === 'reports' ? 'active' : ''}`}
          onClick={() => selectModule('reports')}
        >
          <div className="module-icon">📊</div>
          <h3>Reports</h3>
          <p>Generate inventory and order analytics.</p>
        </div>
        <div
          className={`module-card ${activeModule === 'factory' ? 'active' : ''}`}
          onClick={() => selectModule('factory')}
        >
          <div className="module-icon">🏭</div>
          <h3>Factory</h3>
          <p>Manage raw materials, purchase orders, stock and boxes.</p>
        </div>
        <div
          className={`module-card ${activeModule === 'branches' ? 'active' : ''}`}
          onClick={() => selectModule('branches')}
        >
          <div className="module-icon">🏬</div>
          <h3>Branches</h3>
          <p>Switch branch context and manage locations.</p>
        </div>
      </div>

      <div id="branches" className={`branches-section module-section ${activeModule === 'branches' ? 'visible' : 'hidden'}`}>
        <h2 className="section-title">Branch Manager</h2>
        <p className="section-description">Select a branch to view inventory and order summaries for the selected location.</p>
      </div>

      <div id="factory" className={`factory-section module-section ${activeModule === 'factory' ? 'visible' : 'hidden'}`}>
        <div className="card-panel">
          <div className="section-inline-header">
            <h2>Factory Operations</h2>
            <span className="section-note">Raw materials, purchasing, stock, and box inventory</span>
          </div>

          <div className="factory-grid">
            <div className="factory-card">
              <h3>Raw Materials</h3>
              <table>
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Qty</th>
                    <th>Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {factoryInventory.map(item => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>{item.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="factory-card">
              <h3>Box Inventory</h3>
              <table>
                <thead>
                  <tr>
                    <th>Box Type</th>
                    <th>Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {boxInventory.map(box => (
                    <tr key={box.id}>
                      <td>{box.type}</td>
                      <td>{box.stock}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="factory-card wide-card">
            <h3>Purchase Orders</h3>
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Vendor</th>
                  <th>Item</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {purchaseOrders.map(po => (
                  <tr key={po.id}>
                    <td>{po.id}</td>
                    <td>{po.vendor}</td>
                    <td>{po.item}</td>
                    <td>{po.amount}</td>
                    <td>{po.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="inventory" className={`inventory-section module-section ${activeModule === 'inventory' ? 'visible' : 'hidden'}`}>
        <div className="add-item-section card-panel">
          <div className="section-inline-header">
            <h2>Add New Item</h2>
            <button onClick={addNewItem} className="primary-btn">Add Item</button>
          </div>
          <div className="add-item-form">
            <input
              type="text"
              placeholder="Item Name"
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            />
            <input
              type="number"
              placeholder="Stock"
              value={newItem.stock}
              onChange={(e) => setNewItem({ ...newItem, stock: parseInt(e.target.value) || 0 })}
            />
            <input
              type="number"
              placeholder="Price"
              step="0.01"
              value={newItem.price}
              onChange={(e) => setNewItem({ ...newItem, price: parseFloat(e.target.value) || 0 })}
            />
            <button onClick={addNewItem} className="primary-btn">Add Item</button>
          </div>
        </div>

        <div className="inventory-table card-panel">
          <div className="section-inline-header">
            <h2>Current Inventory</h2>
            <span className="section-note">Branch: {selectedLocation}</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Stock</th>
                <th>Price (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>
                    <input
                      type="number"
                      value={item.stock}
                      onChange={(e) => updateStock(item.id, e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      step="0.01"
                      value={item.price}
                      onChange={(e) => updatePrice(item.id, e.target.value)}
                    />
                  </td>
                  <td>
                    <button onClick={() => removeItem(item.id)} className="remove-btn">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div id="reports" className={`report-module module-section ${activeModule === 'reports' ? 'visible' : 'hidden'}`}>
        <div className="card-panel">
          <div className="section-inline-header">
            <h2>Reports</h2>
            <button onClick={generateReport} className="secondary-btn">Generate Report</button>
          </div>
          <p className="section-description">Run exports and generate analytics from inventory and order data.</p>
          {reportVisible && reportData && (
            <div className="report-panel">
              <div className="report-header">
                <div>
                  <h2>Generated Report</h2>
                  <p>Created at {reportData.generatedAt}</p>
                </div>
                <button className="close-report" onClick={() => setReportVisible(false)}>Close</button>
              </div>

            <div className="report-grid">
              <div className="report-card">
                <h3>Total Inventory</h3>
                <p>{reportData.totalItems} products</p>
              </div>
              <div className="report-card">
                <h3>Total Inventory Value</h3>
                <p>₹{reportData.totalValue}</p>
              </div>
              <div className="report-card">
                <h3>Total Orders</h3>
                <p>{reportData.totalOrders}</p>
              </div>
              <div className="report-card">
                <h3>Pending Orders</h3>
                <p>{reportData.pendingOrders}</p>
              </div>
              <div className="report-card">
                <h3>Completed Orders</h3>
                <p>{reportData.completedOrders}</p>
              </div>
              <div className="report-card">
                <h3>Low Stock Items</h3>
                <p>{reportData.lowStockItems.length}</p>
              </div>
            </div>

            <div className="low-stock-list">
              <h3>Low Stock Items</h3>
              {reportData.lowStockItems.length > 0 ? (
                <ul>
                  {reportData.lowStockItems.map(item => (
                    <li key={item.id}>{item.name} — {item.stock} left</li>
                  ))}
                </ul>
              ) : (
                <p>All items are well-stocked.</p>
              )}
            </div>

            <button className="download-report-btn" onClick={downloadReport}>
              📥 Download Report
            </button>
          </div>
        )}
      </div>

      <div id="orders" className={`orders-section module-section ${activeModule === 'orders' ? 'visible' : 'hidden'}`}>
        <div className="card-panel">
          <div className="section-inline-header">
            <h2>Recent Orders</h2>
            <span className="section-note">Latest 10 orders</span>
          </div>
          {loading ? (
            <p>Loading orders...</p>
          ) : orders.length === 0 ? (
            <p>No orders yet.</p>
          ) : (
            <div className="orders-list">
            {orders.slice(-10).reverse().map(order => (
              <div key={order.id} className="order-card">
                <div className="order-card-header">
                  <div>
                    <h3>Order #{order.id}</h3>
                    <p><strong>Customer:</strong> {order.customerInfo.name}</p>
                    <p><strong>Email:</strong> {order.customerInfo.email}</p>
                    <p><strong>Phone:</strong> {order.customerInfo.phone}</p>
                  </div>
                  <div className="order-status-block">
                    <span className={`status-pill status-${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="order-timeline">
                  <div className="timeline-row">
                    <span className="timeline-label">Purchase</span>
                    <span>{new Date(order.purchaseDate || order.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="timeline-row">
                    <span className="timeline-label">Transfer</span>
                    <span>{order.transferDate ? new Date(order.transferDate).toLocaleString() : 'Pending'}</span>
                  </div>
                  <div className="timeline-row">
                    <span className="timeline-label">Dispatch</span>
                    <span>{order.dispatchDate ? new Date(order.dispatchDate).toLocaleString() : 'Pending'}</span>
                  </div>
                </div>

                <div className="order-controls">
                  <label>
                    Update Status:
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    >
                      <option value="purchase">Purchase</option>
                      <option value="transfer">Transfer</option>
                      <option value="dispatch">Dispatch</option>
                    </select>
                  </label>
                </div>

                <p><strong>Total:</strong> ₹{order.total}</p>
                <p><strong>Items:</strong></p>
                <ul>
                  {order.items.map((item, index) => (
                    <li key={index}>{item.name} x{item.quantity} - ₹{item.price * item.quantity}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;