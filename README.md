# Modern Sweets & Bakery

A modern bakery website built with React and Vite, featuring an admin inventory management portal and AI-powered ordering chatbot.

## Features

- **Main Website**: Beautiful homepage showcasing featured products
- **Products Page**: Display of all bakery items with pricing
- **Locations Page**: Information about all bakery locations including Karannagar, Pirbag, Regal Chawk, and Factory
- **🤖 AI Chatbot**: Interactive ordering assistant that helps customers place orders
- **Orders Page**: View order history and status
- **Admin Portal**: Secure login system for inventory management
- **Inventory Management**: Add, update, and remove products with real-time stock tracking

## Navigation

- **Home**: Welcome page with featured products
- **Products**: Browse and add items to cart
- **Locations**: Find our bakery locations
- **My Orders**: View order history
- **Checkout**: Complete purchase process
- **Admin**: Inventory management portal
- **🤖 Chatbot**: AI assistant for ordering

## 🛒 Shopping Cart Features

- **Add to Cart**: Click "Add to Cart" buttons on product cards
- **Cart Counter**: Live cart item count in header navigation
- **Cart Summary**: View cart total and item count on Products page
- **Notifications**: Visual feedback when items are added
- **Quantity Tracking**: Shows how many of each item are in cart
- **Integrated Chatbot**: Chatbot orders are automatically added to cart

## 💳 Checkout Process

Complete checkout experience with:
- **Cart Review**: View and modify cart items with quantity controls
- **Customer Information**: Name, email, phone, delivery address form
- **Packaging Options**: Standard Box (₹0), Premium Gift Box (₹50), Luxury Gift Basket (₹150)
- **Delivery Options**: Standard (2-3 hours, ₹0), Express (1 hour, ₹30), Scheduled (₹20)
- **Special Instructions**: Optional notes for delivery or dietary requirements
- **Payment Options**: Credit/Debit Card, UPI, Cash on Delivery
- **Order Summary**: Subtotal, packaging, delivery, tax (5%), delivery fee, and total calculation
- **Order Confirmation**: Unique order ID and success confirmation
- **Order History**: View past orders on the Orders page

**Pricing Structure:**
- **Tax Rate**: 5% on all items
- **Delivery Fee**: ₹50 (Free delivery on orders above ₹1000)
- **Packaging Options**: Standard (₹0), Premium (₹50), Luxury (₹150)
- **Delivery Options**: Standard (₹0), Express (₹30), Scheduled (₹20)
## 🎯 **Complete Button Functionality**

### **Home Page**
- **Order Now**: Navigates to Products page to start shopping

### **Products Page**
- **Add to Cart**: Adds items to shopping cart with visual feedback
- **Add Another**: Increases quantity of items already in cart
- **+/- Quantity Controls**: Adjust item quantities in cart
- **Remove Item**: Removes items from cart
- **Proceed to Checkout**: Navigates to checkout page

### **Orders Page**
- **Reorder**: Adds all items from past order back to cart
- **Track Order**: Shows order tracking information
- **Start Shopping**: Navigates to Products page

### **Checkout Page**
- **Quantity Controls**: Adjust item quantities before ordering
- **Remove Item**: Remove items from checkout
- **Place Order**: Submits order and shows confirmation
- **Back to Home**: Returns to homepage after order
- **View My Orders**: Navigates to orders page
- **Start Shopping**: Returns to products page

### **Admin Dashboard**
- **Add Item**: Adds new products to inventory
- **Remove**: Deletes items from inventory
- **Save Changes**: Saves inventory modifications
- **Export CSV**: Downloads inventory as CSV file
- **Generate Report**: Shows inventory analytics

### **ChatBot**
- **Menu**: Shows product menu
- **Order**: Starts ordering process
- **Help**: Provides assistance
- **Support**: Shows contact information
- **Clear**: Clears chat history
- **Close**: Closes chatbot

### **Global Features**
- **Back to Top**: Smooth scroll to top of page
- **Cart Icon**: Shows item count and navigates to checkout
- **Navigation Links**: All header navigation works
## 🤖 Chatbot Features

The AI-powered chatbot can:
- Guide customers through the ordering process
- Display the menu and product information
- Take orders for multiple items
- Calculate totals and confirm orders
- Generate order IDs for tracking
- Handle natural language conversations
- **Automatically add orders to shopping cart**

**Quick Actions**: Menu, Order, Help buttons for easy interaction

## Locations

- Karannagar
- Pirbag
- Regal Chawk
- Factory

## Admin Access

- Username: `admin`
- Password: `admin123`

## Tech Stack

- React 18
- React Router DOM
- Vite
- CSS3

## Available Scripts

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3001/](http://localhost:3001/) to view your running application.

### `npm run build`

Builds the app for production to the `dist` folder.

### `npm test`

Launches the test runner in interactive watch mode.

## Project Structure

```
src/
├── components/
│   ├── Header.jsx/css
│   ├── Footer.jsx/css
│   ├── Home.jsx/css
│   ├── Products.jsx/css
│   ├── Locations.jsx/css
│   ├── Orders.jsx/css
│   ├── Checkout.jsx/css
│   ├── ChatBot.jsx/css
│   ├── AdminLogin.jsx/css
│   ├── AdminDashboard.jsx/css
│   └── BackToTop.jsx/css
├── contexts/
│   └── CartContext.jsx
├── App.jsx
├── App.css
├── index.jsx
└── index.css
```

### Analyzing the Bundle Size

This section has moved here: [https://github.com/btd/rollup-plugin-visualizer#rollup-plugin-visualizer](https://github.com/btd/rollup-plugin-visualizer#rollup-plugin-visualizer)

### Making a Progressive Web App

This section has moved here: [https://dev.to/hamdankhan364/simplifying-progressive-web-app-pwa-development-with-vite-a-beginners-guide-38cf](https://dev.to/hamdankhan364/simplifying-progressive-web-app-pwa-development-with-vite-a-beginners-guide-38cf)

### Advanced Configuration

This section has moved here: [https://vitejs.dev/guide/build.html#advanced-base-options](https://vitejs.dev/guide/build.html#advanced-base-options)

### Deployment

This section has moved here: [https://vitejs.dev/guide/build.html](https://vitejs.dev/guide/build.html)

### Troubleshooting

This section has moved here: [https://vitejs.dev/guide/troubleshooting.html](https://vitejs.dev/guide/troubleshooting.html)
