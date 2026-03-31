const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// ── MIDDLEWARE ──
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "images")));

// ── DB CONNECT ──
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => console.log(`🍷 GODVALLEY running on port ${PORT}`));
  })
  .catch((err) => {
    console.log("❌ DB ERROR:", err);
    process.exit(1);
  });

// ── MODELS ──
const OrderSchema = new mongoose.Schema(
  {
    name: String,
    address: String,
    city: String,
    pincode: String,
    payment: String,
    cart: Array,
    total: Number,
    status: { type: String, default: "Pending" },
  },
  { timestamps: true }
);

const ContactSchema = new mongoose.Schema(
  { name: String, email: String, message: String },
  { timestamps: true }
);

const Order   = mongoose.model("Order", OrderSchema);
const Contact = mongoose.model("Contact", ContactSchema);

// ── ROUTES ──

app.get("/", (req, res) => res.send("🍷 GODVALLEY Backend Running"));

app.get("/api/wines", (req, res) => {
  res.json([
    { id: 1, name: "Red Wine",      price: 1200, image: "/images/red-wine.jpg",      description: "Rich and bold" },
    { id: 2, name: "White Wine",    price: 1000, image: "/images/white-wine.jpg",    description: "Crisp and refreshing" },
    { id: 3, name: "Rosé Wine",     price: 1100, image: "/images/rose-wine.jpg",     description: "Light and fruity" },
    { id: 4, name: "Sparkling Wine",price: 1500, image: "/images/sparkling-wine.jpg",description: "Elegant bubbles" },
    { id: 5, name: "Fruit Wine",    price: 900,  image: "/images/fruit-wine.jpg",    description: "Exotic blends" },
  ]);
});

app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    await new Contact({ name, email, message }).save();
    res.json({ message: "Message received 📩" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/order", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json({ message: "Order placed ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/order/:id", async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/order/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted 🗑️" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET ALL CONTACTS ──
app.get("/api/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── DELETE CONTACT ──
app.delete("/api/contact/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted 🗑️" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/analytics", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json({
      totalOrders:  orders.length,
      totalRevenue: orders.reduce((s, o) => s + o.total, 0),
      pending:      orders.filter(o => o.status === "Pending").length,
      delivered:    orders.filter(o => o.status === "Delivered").length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});