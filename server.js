const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Middleware
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};
app.use(logger);

// Data
let products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mouse" }
];

// Routes
app.get("/", (req, res) => {
    res.json({ message: "Welcome to Day 2 Assignment" });
});

app.get("/api/products", (req, res) => {
    res.json(products);
});

app.get("/api/products/:id", (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    product
        ? res.json(product)
        : res.status(404).json({ message: "Product not found" });
});

app.post("/api/products", (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name
    };
    products.push(newProduct);
    res.json(newProduct);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
