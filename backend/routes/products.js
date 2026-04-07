const express = require('express');
const router = express.Router();

// Sample products data
const products = [
  {
    id: 1,
    name: 'Chocolate Cake',
    price: 450,
    category: 'Cakes',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    description: 'Rich and moist chocolate cake with layers of decadent chocolate frosting'
  },
  {
    id: 2,
    name: 'Vanilla Cupcakes',
    price: 50,
    category: 'Cupcakes',
    image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=800&q=80',
    description: 'Classic vanilla cupcakes topped with creamy vanilla buttercream'
  },
  {
    id: 3,
    name: 'Butter Cookies',
    price: 120,
    category: 'Cookies',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80',
    description: 'Golden butter cookies with a perfect crisp exterior and soft interior'
  },
  {
    id: 4,
    name: 'Croissants',
    price: 80,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    description: 'Flaky, buttery croissants baked fresh every morning'
  },
  {
    id: 5,
    name: 'Brownies',
    price: 200,
    category: 'Bars',
    image: 'https://images.unsplash.com/photo-1607478900766-efe13248b125?auto=format&fit=crop&w=800&q=80',
    description: 'Fudgy chocolate brownies with walnuts and a crackly top'
  },
  {
    id: 6,
    name: 'Donuts',
    price: 60,
    category: 'Donuts',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80',
    description: 'Assorted glazed donuts, perfect for any time of day'
  }
];

// Get all products
router.get('/', (req, res) => {
  res.json(products);
});

// Get product by ID
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

module.exports = router;