const express = require('express')
const categoryRoutes = require("./categories.route");
const productRoutes = require("./products.route");
const uploadRoutes = require("./upload.route");
const authRoutes = require("./auth.route");
const ordersRoutes = require("./orders.route");
const cartRoutes = require('./cart.route.js');
const lookBookRoutes = require('./lookBook.route.js');


function route(app) {
    app.use('/api/categories', categoryRoutes)
    app.use('/api/products', productRoutes)
    app.use('/uploads', express.static("uploads")) // public folder
    app.use('/api/upload', uploadRoutes)// upload routes
    app.use('/api/auth', authRoutes)    // auth routes 
    app.use('/api/orders', ordersRoutes)
    app.use('/api/cart', cartRoutes)
    app.use('/api/lookBook', lookBookRoutes);


}

module.exports = route