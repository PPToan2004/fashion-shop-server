require('dotenv').config()
require("module-alias/register");
const cors = require("cors")
const express = require('express');

const connectDB = require('@/config/db');
const route = require('./routes')
// Connect to DB
const app = express();
connectDB();
const port = Number(process.env.PORT) || 3000

app.use(cors()) // Cho phép FE gọi BE
app.use(express.json()) // đọc Json

// Routes init
route(app)


app.listen(port, () => {
    console.log(`Example app listening on ${port}`)
})