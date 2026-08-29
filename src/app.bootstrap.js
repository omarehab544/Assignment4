const express = require("express");
const { connectDB } = require("./DB/connectionDB.js");

const supplierRouter = require("./modules/suppliers/supplier.controller.js");
const productRouter = require("./modules/products/products.controller.js");
const salesRouter = require("./modules/sales/sales.controller.js");
const seedRouter = require("./modules/seeds/seed.controller.js");

const app = express();
const port = 3000;




const bootStrap=async ()=>{

   await connectDB(app, port);

app.use(express.json());


app.get('/', (req, res) => res.status(200).json({ message: 'Hello World!' }));


app.use("/products", productRouter);
app.use("/suppliers",supplierRouter)
app.use("/sales",salesRouter)
app.use("/seed-data",seedRouter)

// 4. 404 Not Found Handler
app.use("{/*demo}", (req, res) => {
    res.status(404).json({
        message: `req with url:${req.originalUrl} with method:${req.method} not found`,
        status: 404
    });
});




}
module.exports=bootStrap