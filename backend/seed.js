require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');

const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and superior sound quality.',
    price: 2999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    stock: 50,
    brand: 'AudioMax',
    rating: 4.5,
    numReviews: 128,
  },
  {
    name: 'Classic Cotton T-Shirt',
    description: 'Comfortable 100% cotton t-shirt available in multiple colors. Perfect for everyday wear.',
    price: 499,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    stock: 100,
    brand: 'ComfortWear',
    rating: 4.2,
    numReviews: 89,
  },
  {
    name: 'JavaScript: The Good Parts',
    description: 'Essential guide to JavaScript programming by Douglas Crockford. A must-read for developers.',
    price: 599,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1532012197268-da8521bd1640?w=400',
    stock: 75,
    brand: "O'Reilly",
    rating: 4.8,
    numReviews: 256,
  },
  {
    name: 'Smart LED Desk Lamp',
    description: 'Adjustable LED desk lamp with touch controls, USB charging port, and multiple brightness levels.',
    price: 1299,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1507473889965-16feacdb934a?w=400',
    stock: 40,
    brand: 'BrightHome',
    rating: 4.3,
    numReviews: 67,
  },
  {
    name: 'Professional Running Shoes',
    description: 'Lightweight running shoes with cushioned sole and breathable mesh upper for maximum comfort.',
    price: 3499,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    stock: 60,
    brand: 'SpeedRun',
    rating: 4.6,
    numReviews: 143,
  },
  {
    name: 'Organic Face Moisturizer',
    description: 'Natural organic face moisturizer with vitamin E and aloe vera for all skin types.',
    price: 799,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400',
    stock: 80,
    brand: 'PureGlow',
    rating: 4.4,
    numReviews: 92,
  },
  {
    name: 'Building Blocks Set',
    description: 'Creative building blocks set with 500 pieces for endless imaginative play.',
    price: 999,
    category: 'Toys',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400',
    stock: 45,
    brand: 'PlayCraft',
    rating: 4.7,
    numReviews: 178,
  },
  {
    name: '4K Ultra HD Smart TV',
    description: '55-inch 4K Ultra HD Smart TV with HDR, built-in streaming apps, and voice control.',
    price: 45999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1593359673509-e6f4d6a0a921?w=400',
    stock: 20,
    brand: 'ViewTech',
    rating: 4.5,
    numReviews: 312,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    await User.deleteMany({ email: { $in: ['admin@shopez.com', 'user@shopez.com'] } });

    await Product.insertMany(products);
    console.log('Products seeded');

    await User.create([
      {
        name: 'Admin User',
        email: 'admin@shopez.com',
        password: 'admin123',
        role: 'admin',
        phone: '555-0100',
      },
      {
        name: 'John Doe',
        email: 'user@shopez.com',
        password: 'user123',
        role: 'user',
        phone: '555-0101',
        address: {
          street: '123 Main St',
          city: 'Mumbai',
          state: 'Maharashtra',
          zipCode: '400001',
          country: 'India',
        },
      },
    ]);

    console.log('Users seeded');
    console.log('\nDemo Accounts:');
    console.log('Admin: admin@shopez.com / admin123');
    console.log('User:  user@shopez.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
