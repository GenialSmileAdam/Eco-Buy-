require("dotenv").config();

const mongoose = require("mongoose");

const User = require("./Backend/models/User");
const Product = require("./Backend/models/Product");
const Cart = require("./Backend/models/Cart");
const Order = require("./Backend/models/Order");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/eco-buy";

const usersData = [
  {
    name: "Amara Obi",
    email: "amara@example.com",
    password: "password123",
    role: "customer",
  },
  {
    name: "Chidi Eze",
    email: "chidi@example.com",
    password: "password123",
    role: "customer",
  },
  {
    name: "Fatima Bello",
    email: "fatima@example.com",
    password: "password123",
    role: "customer",
  },
  {
    name: "Bob Admin",
    email: "admin@example.com",
    password: "password123",
    role: "admin",
  },
];

const productsData = [
  {
    name: "Bamboo Toothbrush Set",
    description: "Pack of four biodegradable bamboo toothbrushes with soft BPA-free bristles.",
    price: 3500,
    category: "Personal Care",
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&q=80",
    material: "bamboo",
    shippingType: "local",
    stock: 120,
    recyclable: false,
    biodegradable: true,
    labels: ["biodegradable", "zero waste", "vegan"],
  },
  {
    name: "Stainless Steel Bottle",
    description: "Reusable insulated bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 12500,
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",
    material: "aluminum",
    shippingType: "regional",
    stock: 90,
    recyclable: true,
    biodegradable: false,
    labels: ["reusable", "BPA free"],
  },
  {
    name: "Organic Cotton Tote Bag",
    description: "Durable organic cotton tote for groceries, books, and everyday errands.",
    price: 5500,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=800&q=80",
    material: "organic_cotton",
    shippingType: "local",
    stock: 140,
    recyclable: true,
    biodegradable: true,
    labels: ["organic", "fair trade"],
  },
  {
    name: "Beeswax Food Wrap Set",
    description: "Reusable food wraps made with cotton, beeswax, tree resin, and jojoba oil.",
    price: 7000,
    category: "Kitchen",
    image: "https://plus.unsplash.com/premium_photo-1664283229681-bed904c8ecfa?w=800&q=80",
    material: "organic_cotton",
    shippingType: "regional",
    stock: 85,
    recyclable: false,
    biodegradable: true,
    labels: ["plastic free", "compostable"],
  },
  {
    name: "Reusable Coffee Cup",
    description: "Ceramic-lined travel cup with a leak-resistant lid for daily coffee runs.",
    price: 9500,
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
    material: "recycled_plastic",
    shippingType: "regional",
    stock: 70,
    recyclable: true,
    biodegradable: false,
    labels: ["reusable", "dishwasher safe"],
  },
  {
    name: "Natural Soap Bar Set",
    description: "Cold-process vegan soap bars wrapped in recycled paper.",
    price: 4500,
    category: "Personal Care",
    image: "https://images.pexels.com/photos/6621322/pexels-photo-6621322.jpeg",
    material: "paper",
    shippingType: "local",
    stock: 160,
    recyclable: true,
    biodegradable: true,
    labels: ["vegan", "palm oil free"],
  },
  {
    name: "Bamboo Cutlery Set",
    description: "Five-piece travel cutlery kit with a reusable pouch.",
    price: 5800,
    category: "Kitchen",
    image: "https://images.pexels.com/photos/9475305/pexels-photo-9475305.jpeg",
    material: "bamboo",
    shippingType: "local",
    stock: 110,
    recyclable: false,
    biodegradable: true,
    labels: ["travel", "plastic free"],
  },
  {
    name: "Handmade Clay Bowl Set",
    description: "Set of three artisan bowls made with naturally fired clay.",
    price: 11000,
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
    material: "glass",
    shippingType: "regional",
    stock: 45,
    recyclable: false,
    biodegradable: false,
    labels: ["artisan", "handmade"],
  },
  {
    name: "Bamboo Notebook",
    description: "A5 notebook with a bamboo cover and recycled paper pages.",
    price: 3200,
    category: "Stationery",
    image: "https://images.pexels.com/photos/4792668/pexels-photo-4792668.jpeg",
    material: "bamboo",
    shippingType: "local",
    stock: 180,
    recyclable: true,
    biodegradable: true,
    labels: ["recycled paper", "FSC"],
  },
  {
    name: "Solar Phone Charger",
    description: "Portable 20,000mAh solar power bank with dual USB output.",
    price: 22000,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1624397640148-949b1732bb0a?w=800&q=80",
    material: "electronics",
    shippingType: "international",
    stock: 35,
    recyclable: true,
    biodegradable: false,
    labels: ["solar", "portable"],
  },
  {
    name: "Organic Linen Bedsheet",
    description: "Breathable linen bedsheet set made from responsibly sourced fibers.",
    price: 28000,
    category: "Home & Living",
    image: "https://images.pexels.com/photos/4794900/pexels-photo-4794900.jpeg",
    material: "organic_cotton",
    shippingType: "regional",
    stock: 55,
    recyclable: true,
    biodegradable: true,
    labels: ["organic", "low water"],
  },
  {
    name: "Wooden Hairbrush",
    description: "FSC wood hairbrush with natural bristles and a plastic-free handle.",
    price: 6500,
    category: "Personal Care",
    image: "https://images.pexels.com/photos/9096593/pexels-photo-9096593.jpeg",
    material: "bamboo",
    shippingType: "local",
    stock: 95,
    recyclable: false,
    biodegradable: true,
    labels: ["FSC", "plastic free"],
  },
  {
    name: "Soy Wax Candle Set",
    description: "Two clean-burning soy candles scented with natural essential oils.",
    price: 8500,
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=800&q=80",
    material: "glass",
    shippingType: "regional",
    stock: 75,
    recyclable: true,
    biodegradable: false,
    labels: ["soy wax", "reusable jar"],
  },
  {
    name: "Recycled Denim Tote",
    description: "Handmade tote stitched from upcycled denim offcuts.",
    price: 9500,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    material: "recycled_plastic",
    shippingType: "regional",
    stock: 50,
    recyclable: true,
    biodegradable: false,
    labels: ["upcycled", "handmade"],
  },
  {
    name: "Compostable Phone Case",
    description: "Plant-based phone case designed to compost after its useful life.",
    price: 7500,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80",
    material: "paper",
    shippingType: "regional",
    stock: 100,
    recyclable: false,
    biodegradable: true,
    labels: ["plant based", "compostable"],
  },
  {
    name: "Bamboo Kitchen Brush Set",
    description: "Four bamboo cleaning brushes with sisal bristles for home use.",
    price: 6200,
    category: "Kitchen",
    image: "https://images.pexels.com/photos/7814792/pexels-photo-7814792.jpeg",
    material: "bamboo",
    shippingType: "local",
    stock: 130,
    recyclable: false,
    biodegradable: true,
    labels: ["sisal", "plastic free"],
  },
  {
    name: "Cork Yoga Mat",
    description: "Natural cork yoga mat with a non-slip backing for daily practice.",
    price: 38000,
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&q=80",
    material: "leather",
    shippingType: "regional",
    stock: 40,
    recyclable: false,
    biodegradable: true,
    labels: ["natural cork", "PVC free"],
  },
  {
    name: "Seed Paper Notebook",
    description: "Notebook made with plantable seed paper that grows wildflowers.",
    price: 8800,
    category: "Stationery",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80",
    material: "paper",
    shippingType: "local",
    stock: 115,
    recyclable: true,
    biodegradable: true,
    labels: ["plantable", "wildflower"],
  },
  {
    name: "Natural Loofah Sponge",
    description: "Compostable loofah sponge pack for kitchen and bath use.",
    price: 2200,
    category: "Personal Care",
    image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=800&q=80",
    material: "paper",
    shippingType: "local",
    stock: 200,
    recyclable: false,
    biodegradable: true,
    labels: ["natural", "compostable"],
  },
  {
    name: "Organic Cotton Pads",
    description: "Reusable organic cotton pads with a washable mesh laundry bag.",
    price: 10000,
    category: "Personal Care",
    image: "https://images.pexels.com/photos/16824609/pexels-photo-16824609.jpeg",
    material: "organic_cotton",
    shippingType: "local",
    stock: 125,
    recyclable: true,
    biodegradable: true,
    labels: ["reusable", "organic cotton"],
  },
  {
    name: "Bamboo Sunglasses",
    description: "Lightweight bamboo frame sunglasses with UV400 polarized lenses.",
    price: 15000,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    material: "bamboo",
    shippingType: "regional",
    stock: 65,
    recyclable: false,
    biodegradable: true,
    labels: ["UV400", "FSC bamboo"],
  },
  {
    name: "Recycled Glass Jar Set",
    description: "Airtight recycled glass jars for pantry storage and meal prep.",
    price: 13800,
    category: "Kitchen",
    image: "https://plus.unsplash.com/premium_photo-1664007755672-31c856f74ac3?w=800&q=80",
    material: "glass",
    shippingType: "regional",
    stock: 80,
    recyclable: true,
    biodegradable: false,
    labels: ["recycled glass", "airtight"],
  },
  {
    name: "Wooden Pen Set",
    description: "Three refillable wooden pens packaged in a recycled paper gift box.",
    price: 4200,
    category: "Stationery",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=800&q=80",
    material: "bamboo",
    shippingType: "local",
    stock: 150,
    recyclable: true,
    biodegradable: true,
    labels: ["refillable", "gift ready"],
  },
  {
    name: "Hemp Backpack",
    description: "Durable hemp canvas backpack with a laptop sleeve and metal hardware.",
    price: 32000,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    material: "organic_cotton",
    shippingType: "regional",
    stock: 48,
    recyclable: true,
    biodegradable: true,
    labels: ["hemp", "durable"],
  },
  {
    name: "Recycled Plastic Planter",
    description: "Self-watering planter made from recycled household plastic.",
    price: 7800,
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80",
    material: "recycled_plastic",
    shippingType: "regional",
    stock: 90,
    recyclable: true,
    biodegradable: false,
    labels: ["self watering", "recycled"],
  },
  {
    name: "Recycled Paper Gift Wrap",
    description: "Plastic-free gift wrap bundle with recycled paper sheets and twine.",
    price: 2800,
    category: "Stationery",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800&q=80",
    material: "paper",
    shippingType: "local",
    stock: 210,
    recyclable: true,
    biodegradable: true,
    labels: ["recycled", "plastic free"],
  },
  {
    name: "Low-Waste Laundry Sheets",
    description: "Concentrated laundry detergent sheets in a recyclable paper box.",
    price: 6400,
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&q=80",
    material: "paper",
    shippingType: "local",
    stock: 170,
    recyclable: true,
    biodegradable: true,
    labels: ["low waste", "detergent"],
  },
  {
    name: "Solar Garden Lantern",
    description: "Outdoor solar lantern with warm LED lighting and recycled aluminum casing.",
    price: 16500,
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80",
    material: "electronics",
    shippingType: "international",
    stock: 38,
    recyclable: true,
    biodegradable: false,
    labels: ["solar", "outdoor"],
  },
  {
    name: "Recycled Aluminum Lunchbox",
    description: "Lightweight lunchbox with silicone seal and removable divider.",
    price: 11800,
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&q=80",
    material: "aluminum",
    shippingType: "regional",
    stock: 95,
    recyclable: true,
    biodegradable: false,
    labels: ["reusable", "food safe"],
  },
  {
    name: "Organic Cotton Apron",
    description: "Adjustable kitchen apron made from organic cotton canvas.",
    price: 9000,
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
    material: "organic_cotton",
    shippingType: "local",
    stock: 75,
    recyclable: true,
    biodegradable: true,
    labels: ["organic", "washable"],
  },
  {
    name: "Fair Trade Cotton Socks",
    description: "Three-pack of breathable organic cotton socks from a fair trade supplier.",
    price: 5200,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=800&q=80",
    material: "organic_cotton",
    shippingType: "regional",
    stock: 135,
    recyclable: true,
    biodegradable: true,
    labels: ["fair trade", "organic"],
  },
  {
    name: "Recycled Polyester Rain Jacket",
    description: "Lightweight water-resistant jacket made with recycled polyester fibers.",
    price: 24500,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=800&q=80",
    material: "polyester",
    shippingType: "international",
    stock: 42,
    recyclable: true,
    biodegradable: false,
    labels: ["recycled fibers", "water resistant"],
  },
];

const orderSpecs = [
  {
    userEmail: "amara@example.com",
    status: "completed",
    daysAgo: 4,
    items: [
      ["Bamboo Toothbrush Set", 2],
      ["Natural Soap Bar Set", 3],
      ["Organic Cotton Pads", 1],
    ],
  },
  {
    userEmail: "amara@example.com",
    status: "shipped",
    daysAgo: 12,
    items: [
      ["Stainless Steel Bottle", 1],
      ["Reusable Coffee Cup", 1],
    ],
  },
  {
    userEmail: "amara@example.com",
    status: "completed",
    daysAgo: 28,
    items: [
      ["Organic Cotton Tote Bag", 2],
      ["Recycled Paper Gift Wrap", 2],
      ["Seed Paper Notebook", 1],
    ],
  },
  {
    userEmail: "amara@example.com",
    status: "paid",
    daysAgo: 46,
    items: [
      ["Hemp Backpack", 1],
      ["Bamboo Sunglasses", 1],
    ],
  },
  {
    userEmail: "chidi@example.com",
    status: "completed",
    daysAgo: 7,
    items: [
      ["Solar Phone Charger", 1],
      ["Solar Garden Lantern", 2],
    ],
  },
  {
    userEmail: "chidi@example.com",
    status: "completed",
    daysAgo: 19,
    items: [
      ["Bamboo Kitchen Brush Set", 1],
      ["Beeswax Food Wrap Set", 2],
      ["Recycled Glass Jar Set", 1],
    ],
  },
  {
    userEmail: "chidi@example.com",
    status: "pending",
    daysAgo: 1,
    items: [
      ["Recycled Aluminum Lunchbox", 1],
      ["Organic Cotton Apron", 1],
    ],
  },
  {
    userEmail: "fatima@example.com",
    status: "completed",
    daysAgo: 5,
    items: [
      ["Organic Linen Bedsheet", 1],
      ["Soy Wax Candle Set", 2],
    ],
  },
  {
    userEmail: "fatima@example.com",
    status: "shipped",
    daysAgo: 16,
    items: [
      ["Cork Yoga Mat", 1],
      ["Natural Loofah Sponge", 4],
    ],
  },
  {
    userEmail: "fatima@example.com",
    status: "completed",
    daysAgo: 35,
    items: [
      ["Fair Trade Cotton Socks", 3],
      ["Low-Waste Laundry Sheets", 2],
      ["Recycled Plastic Planter", 1],
    ],
  },
];

const toMoney = (value) => Math.round(value * 100) / 100;
const toCarbon = (value) => Math.round(value * 100) / 100;

const buildOrder = ({ spec, usersByEmail, productsByName }) => {
  const products = spec.items.map(([productName, quantity]) => {
    const product = productsByName.get(productName);

    if (!product) {
      throw new Error(`Missing product for seeded order: ${productName}`);
    }

    return {
      product: product._id,
      quantity,
      price: product.price,
      carbonFootprint: product.carbonFootprint,
    };
  });

  return {
    user: usersByEmail.get(spec.userEmail)._id,
    products,
    totalPrice: toMoney(
      products.reduce((total, item) => total + item.price * item.quantity, 0)
    ),
    totalCarbonFootprint: toCarbon(
      products.reduce(
        (total, item) => total + item.carbonFootprint * item.quantity,
        0
      )
    ),
    status: spec.status,
    createdAt: new Date(Date.now() - spec.daysAgo * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - spec.daysAgo * 24 * 60 * 60 * 1000),
  };
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    await Promise.all([
      User.deleteMany({}),
      Product.deleteMany({}),
      Cart.deleteMany({}),
      Order.deleteMany({}),
    ]);
    console.log("Cleared existing collections");

    const users = await User.create(usersData);
    const admin = users.find((user) => user.role === "admin");
    const customers = users.filter((user) => user.role === "customer");
    const usersByEmail = new Map(users.map((user) => [user.email, user]));
    console.log(`Seeded ${users.length} users`);

    const products = await Product.create(
      productsData.map((product) => ({
        ...product,
        createdBy: admin._id,
      }))
    );
    const productsByName = new Map(
      products.map((product) => [product.name, product])
    );
    console.log(`Seeded ${products.length} products`);

    const carts = customers.map((customer, index) => ({
      user: customer._id,
      items: products.slice(index * 3, index * 3 + 3).map((product, itemIndex) => ({
        product: product._id,
        quantity: itemIndex + 1,
      })),
    }));
    await Cart.create(carts);
    console.log(`Seeded ${carts.length} carts`);

    const orders = orderSpecs.map((spec) =>
      buildOrder({ spec, usersByEmail, productsByName })
    );
    await Order.create(orders);
    console.log(`Seeded ${orders.length} orders`);

    console.log("\nSeeding completed successfully.");
    console.log("Demo accounts:");
    console.log("- Customer: amara@example.com / password123");
    console.log("- Customer: chidi@example.com / password123");
    console.log("- Customer: fatima@example.com / password123");
    console.log("- Admin: admin@example.com / password123");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedDatabase();
