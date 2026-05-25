const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');

const routePath = require.resolve('../routes/orders');
const productPath = require.resolve('../models/Product');
const orderPath = require.resolve('../models/Order');
const storePath = require.resolve('../models/Store');
const authPath = require.resolve('../middleware/auth');

function loadApp({ products }) {
    const updates = [];
    let savedOrder = null;

    const Product = {
        async findById(id) {
            return products[id] || null;
        },
        async findByIdAndUpdate(id, update) {
            updates.push({ id, update });
            return products[id] || null;
        },
    };

    class Order {
        constructor(data) {
            Object.assign(this, data);
            savedOrder = this;
        }

        async save() {}
    }

    const auth = (req, res, next) => {
        req.user = { _id: 'customer-1' };
        next();
    };

    delete require.cache[routePath];
    require.cache[productPath] = { exports: Product };
    require.cache[orderPath] = { exports: Order };
    require.cache[storePath] = { exports: {} };
    require.cache[authPath] = { exports: { auth } };

    const app = express();
    app.use(express.json());
    app.use('/orders', require('../routes/orders'));

    return { app, updates, getSavedOrder: () => savedOrder };
}

async function postOrder(app, body) {
    const server = app.listen(0);
    try {
        const { port } = server.address();
        const response = await fetch(`http://127.0.0.1:${port}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        return {
            status: response.status,
            body: await response.json(),
        };
    } finally {
        await new Promise((resolve, reject) => {
            server.close((err) => (err ? reject(err) : resolve()));
        });
    }
}

test('POST /orders rejects quantities greater than available stock', async () => {
    const { app, updates, getSavedOrder } = loadApp({
        products: {
            'product-1': {
                _id: 'product-1',
                name: 'Handmade Bag',
                price: 750,
                images: [],
                stock: 2,
                store: 'store-1',
            },
        },
    });

    const response = await postOrder(app, {
        paymentId: 'payment-1',
        items: [{ product: 'product-1', quantity: 3 }],
        shippingAddress: { fullName: 'Aarav' },
    });

    assert.equal(response.status, 400);
    assert.deepEqual(response.body, {
        message: 'Insufficient stock for "Handmade Bag". Available: 2',
    });
    assert.equal(getSavedOrder(), null);
    assert.deepEqual(updates, []);
});

test('POST /orders decrements product stock after saving the order', async () => {
    const { app, updates, getSavedOrder } = loadApp({
        products: {
            'product-1': {
                _id: 'product-1',
                name: 'Handmade Bag',
                price: 750,
                images: ['bag.jpg'],
                stock: 5,
                store: 'store-1',
            },
        },
    });

    const response = await postOrder(app, {
        paymentId: 'payment-1',
        items: [{ product: 'product-1', quantity: 2 }],
        shippingAddress: { fullName: 'Aarav' },
    });

    assert.equal(response.status, 201);
    assert.equal(getSavedOrder().totalAmount, 1500);
    assert.deepEqual(updates, [
        {
            id: 'product-1',
            update: { $inc: { stock: -2 } },
        },
    ]);
});
