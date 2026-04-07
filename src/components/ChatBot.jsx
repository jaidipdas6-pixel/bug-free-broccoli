import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './ChatBot.css';

function ChatBot() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');
  const { addToCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your bakery assistant. How can I help you today?", sender: 'bot', timestamp: new Date() }
  ]);
  const [currentStep, setCurrentStep] = useState('greeting');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [currentProduct, setCurrentProduct] = useState(null);
  const messagesEndRef = useRef(null);

  const products = [
    { id: 1, name: 'Chocolate Cake', price: 450 },
    { id: 2, name: 'Vanilla Cupcakes', price: 50 },
    { id: 3, name: 'Butter Cookies', price: 120 },
    { id: 4, name: 'Croissants', price: 80 },
    { id: 5, name: 'Brownies', price: 200 },
    { id: 6, name: 'Donuts', price: 60 },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && isAdminPage) {
      addMessage("Admin chat is active. Ask about orders, inventory, or export reports.", 'bot');
    }
  }, [isOpen, isAdminPage]);

  const addMessage = (text, sender = 'bot') => {
    setMessages(prev => [...prev, { text, sender, timestamp: new Date() }]);
  };

  const handleUserMessage = (message) => {
    addMessage(message, 'user');

    setTimeout(() => {
      if (isAdminPage && processAdminInput(message.toLowerCase())) {
        return;
      }
      processUserInput(message.toLowerCase());
    }, 500);
  };

  const processAdminInput = (input) => {
    if (input.includes('dashboard') || input.includes('portal')) {
      addMessage("This is the admin dashboard. Use the inventory table, report buttons, and order status controls below.");
      return true;
    }
    if (input.includes('order') || input.includes('orders')) {
      addMessage("Admin tip: review pending orders in the Orders section, then update status to transfer or dispatch.");
      return true;
    }
    if (input.includes('inventory') || input.includes('stock')) {
      addMessage("Admin tip: update item stock and price in the inventory table, then click Save Changes or Export CSV.");
      return true;
    }
    if (input.includes('report') || input.includes('export')) {
      addMessage("Admin tip: generate a report here to see inventory totals, low-stock items, and order counts.");
      return true;
    }
    if (input.includes('help')) {
      addMessage("Admin chat mode: ask about orders, inventory, reports, or export instructions. You can also use the dashboard controls directly.");
      return true;
    }
    if (input.includes('login') || input.includes('sign in')) {
      addMessage("To access the portal, visit the /admin page and sign in with your admin credentials.");
      return true;
    }
    return false;
  };

  const processUserInput = (input) => {
    if (!isAdminPage && input.includes('admin')) {
      addMessage("To access the admin portal, go to the /admin page and sign in. From there you can manage orders, inventory, and reports.");
      return;
    }

    switch (currentStep) {
      case 'greeting':
        if (input.includes('order') || input.includes('buy') || input.includes('cake') || input.includes('cookie')) {
          showProducts();
        } else if (input.includes('menu') || input.includes('products')) {
          showProducts();
        } else {
          addMessage("I can help you place an order for our delicious bakery items! Would you like to see our menu?");
          setCurrentStep('waiting_for_menu');
        }
        break;

      case 'waiting_for_menu':
        if (input.includes('yes') || input.includes('sure') || input.includes('menu')) {
          showProducts();
        } else {
          addMessage("No problem! Let me know if you need anything else.");
        }
        break;

      case 'selecting_product':
        const productIndex = parseInt(input) - 1;
        if (productIndex >= 0 && productIndex < products.length) {
          setCurrentProduct(products[productIndex]);
          addMessage(`Great choice! How many ${products[productIndex].name} would you like?`);
          setCurrentStep('quantity');
        } else {
          addMessage("Please select a valid product number from the menu.");
        }
        break;

      case 'quantity':
        const quantity = parseInt(input);
        if (quantity > 0) {
          const orderItem = { ...currentProduct, quantity };
          setSelectedProducts(prev => [...prev, orderItem]);
          addMessage(`Added ${quantity} ${currentProduct.name}(s) to your order. Would you like to add more items? (yes/no)`);
          setCurrentStep('add_more');
        } else {
          addMessage("Please enter a valid quantity.");
        }
        break;

      case 'add_more':
        if (input.includes('yes') || input.includes('more')) {
          showProducts();
        } else {
          showOrderSummary();
        }
        break;

      case 'confirm_order':
        if (input.includes('yes') || input.includes('confirm')) {
          placeOrder();
        } else {
          addMessage("Order cancelled. Would you like to start over? (yes/no)");
          setCurrentStep('start_over');
        }
        break;

      case 'start_over':
        if (input.includes('yes')) {
          setSelectedProducts([]);
          setCurrentStep('greeting');
          addMessage("Let's start fresh! How can I help you today?");
        } else {
          addMessage("No problem! Let me know if you need anything else.");
        }
        break;

      default:
        addMessage("I'm not sure I understand. Would you like to see our menu or place an order?");
        setCurrentStep('greeting');
    }
  };

  const showProducts = () => {
    let menuText = "Here's our menu:\n\n";
    products.forEach((product, index) => {
      menuText += `${index + 1}. ${product.name} - ₹${product.price}\n`;
    });
    menuText += "\nPlease reply with the number of the item you'd like to order.";
    addMessage(menuText);
    setCurrentStep('selecting_product');
  };

  const showOrderSummary = () => {
    let summary = "Here's your order summary:\n\n";
    let total = 0;
    selectedProducts.forEach(item => {
      const itemTotal = item.price * item.quantity;
      summary += `${item.name} x${item.quantity} - ₹${itemTotal}\n`;
      total += itemTotal;
    });
    summary += `\nTotal: ₹${total}\n\nWould you like to confirm this order? (yes/no)`;
    addMessage(summary);
    setCurrentStep('confirm_order');
  };

  const clearChat = () => {
    setMessages([
      { text: "Hello! I'm your bakery assistant. How can I help you today?", sender: 'bot', timestamp: new Date() }
    ]);
    setCurrentStep('greeting');
  };

  const contactSupport = () => {
    addMessage("You can contact our support team:\n📞 Phone: +91-9876543210\n📧 Email: support@modernsweets.com\n🕒 Hours: 9 AM - 9 PM", 'bot');
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'menu':
        handleUserMessage('show menu');
        break;
      case 'order':
        handleUserMessage('I want to order');
        break;
      case 'help':
        handleUserMessage('help');
        break;
      case 'adminOrders':
        handleUserMessage('show orders');
        break;
      case 'adminInventory':
        handleUserMessage('show inventory');
        break;
      case 'adminReport':
        handleUserMessage('show report');
        break;
      default:
        handleUserMessage(action);
        break;
    }
  };

  return (
    <>
      {!isOpen && (
        <div className="chatbot-toggle" onClick={() => setIsOpen(true)}>
          <img
            src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=60&q=80"
            alt="Bakery Chat Assistant"
            className="chatbot-icon"
          />
        </div>
      )}

      {isOpen && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <h3>{isAdminPage ? 'Admin Chat Assistant' : 'Bakery Assistant'}</h3>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                <div className="message-content">{msg.text}</div>
                <div className="message-time">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input">
            <div className="quick-actions">
              {isAdminPage ? (
                <>
                  <button onClick={() => handleQuickAction('adminOrders')}>📦 Orders</button>
                  <button onClick={() => handleQuickAction('adminInventory')}>📊 Inventory</button>
                  <button onClick={() => handleQuickAction('adminReport')}>📁 Reports</button>
                  <button onClick={contactSupport}>📞 Support</button>
                  <button onClick={clearChat}>🗑️ Clear</button>
                </>
              ) : (
                <>
                  <button onClick={() => handleQuickAction('menu')}>📋 Menu</button>
                  <button onClick={() => handleQuickAction('order')}>🛒 Order</button>
                  <button onClick={() => handleQuickAction('help')}>❓ Help</button>
                  <button onClick={contactSupport}>📞 Support</button>
                  <button onClick={clearChat}>🗑️ Clear</button>
                </>
              )}
            </div>
            <div className="input-area">
              <input
                type="text"
                placeholder="Type your message..."
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value.trim()) {
                    handleUserMessage(e.target.value.trim());
                    e.target.value = '';
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;