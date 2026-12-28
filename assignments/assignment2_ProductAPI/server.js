
import express from "express";

const app = express();
const PORT = 3001;

app.use(express.json());

// Generate 100 products
let products = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    category: ["Electronics", "Clothing", "Books", "Accessories", "Home"][i % 5],
    price: (i + 1) * 100,
    stock: (i + 1) * 2
}));

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Product REST API");
});

// Get all products
app.get("/products", (req, res) => {
    res.json({
        total: products.length,
        products
    });
});

// Get product by ID
app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});

// Add new product
app.post("/products", (req, res) => {
    const { name, category, price, stock } = req.body;

    const newProduct = {
        id: products.length > 0
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        category,
        price,
        stock
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

// Update product
app.put("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    Object.assign(product, req.body);

    res.json({
        message: "Product updated successfully",
        product
    });
});

// Delete product
app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    products.splice(index, 1);

    res.json({ message: "Product deleted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
