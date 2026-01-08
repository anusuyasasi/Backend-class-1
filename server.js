import express from "express";

const app = express();
app.use(express.json());

// ================== TEMP DATABASE (In-Memory) ==================
let brands = [];
let categories = [];
let suppliers = [];
let stores = [];
let products = [];

// Auto Increment IDs
let brandId = 1;
let categoryId = 1;
let supplierId = 1;
let storeId = 1;
let productId = 1;

// ================== BRAND ==================
app.post("/api/brands", (req, res) => {
  const brand = { id: brandId++, name: req.body.name };
  brands.push(brand);
  res.json(brand);
});

app.get("/api/brands", (req, res) => {
  res.json(brands);
});

// ================== CATEGORY ==================
app.post("/api/categories", (req, res) => {
  const category = { id: categoryId++, name: req.body.name };
  categories.push(category);
  res.json(category);
});

app.get("/api/categories", (req, res) => {
  res.json(categories);
});

// ================== SUPPLIER ==================
app.post("/api/suppliers", (req, res) => {
  const supplier = {
    id: supplierId++,
    name: req.body.name,
    contact: req.body.contact
  };
  suppliers.push(supplier);
  res.json(supplier);
});

app.get("/api/suppliers", (req, res) => {
  res.json(suppliers);
});

// ================== STORE ==================
app.post("/api/stores", (req, res) => {
  const store = {
    id: storeId++,
    name: req.body.name,
    location: req.body.location
  };
  stores.push(store);
  res.json(store);
});

app.get("/api/stores", (req, res) => {
  res.json(stores);
});

// ================== PRODUCT ==================
app.post("/api/products", (req, res) => {
  const product = {
    id: productId++,
    name: req.body.name,
    brandId: req.body.brandId,
    categoryId: req.body.categoryId,
    supplierId: req.body.supplierId,
    storeId: req.body.storeId,
    price: req.body.price,
    stock: req.body.stock || 0
  };
  products.push(product);
  res.json(product);
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
});

app.put("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  product.name = req.body.name || product.name;
  product.price = req.body.price || product.price;

  res.json(product);
});

app.delete("/api/products/:id", (req, res) => {
  products = products.filter(p => p.id != req.params.id);
  res.json({ message: "Product deleted successfully" });
});

// ================== STOCK ==================
app.get("/api/products/:id/stock", (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({
    productId: product.id,
    availableStock: product.stock
  });
});

app.post("/api/stock/in", (req, res) => {
  const product = products.find(p => p.id == req.body.productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  product.stock += req.body.quantity;
  res.json({ message: "Stock added", stock: product.stock });
});

app.post("/api/stock/out", (req, res) => {
  const product = products.find(p => p.id == req.body.productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (product.stock < req.body.quantity) {
    return res.status(400).json({ message: "Insufficient stock" });
  }

  product.stock -= req.body.quantity;
  res.json({ message: "Stock removed", stock: product.stock });
});

// ================== REPORTS ==================
app.get("/api/reports/low-stock", (req, res) => {
  res.json(products.filter(p => p.stock <= 5));
});

app.get("/api/reports/summary", (req, res) => {
  res.json({
    totalProducts: products.length,
    totalStock: products.reduce((sum, p) => sum + p.stock, 0),
    outOfStock: products.filter(p => p.stock === 0).length
  });
});

// ================== SERVER ==================
app.listen(3000, () => {
  console.log("Inventory Management Server running on port 3000");
});
