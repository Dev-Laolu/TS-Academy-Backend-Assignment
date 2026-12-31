
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// In-memory product storage
let products = [
    {
        id: 1,
        name: "Bath Towel",
        price: 15000,
        description: "White hotel bath towel"
    },
    {
        id: 2,
        name: "Hand Towel",
        price: 7000,
        description: "Hotel hand towel"
    }
];

// Generate unique product IDs
let nextId = 3;

// 1. CREATE A PRODUCT
app.post('/products', (req, res) => {
    const { name, price, description } = req.body || {};

    if (!name || typeof name !== 'string' ||
        typeof price !== 'number' ||
        !Number.isFinite(price) || price < 0) {
        return res.status(400).json({
            message: "Valid product name and price are required"
        });
    }

    const newProduct = {
        id: nextId++,
        name,
        price,
        description: description || ""
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});

// 2. GET ALL PRODUCTS
app.get('/products', (req, res) => {
    res.status(200).json(products);
});

// 3. GET A PRODUCT BY ID
app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});

// 4. UPDATE A PRODUCT
app.put('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body || {};

    if (!name || typeof name !== 'string' ||
        typeof price !== 'number' ||
        !Number.isFinite(price) || price < 0) {
        return res.status(400).json({
            message: "Valid product name and price are required"
        });
    }

    product.name = name;
    product.price = price;
    product.description = description || "";

    res.status(200).json({
        message: "Product updated successfully",
        product
    });
});

// 5. DELETE A PRODUCT
app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1);

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct[0]
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
