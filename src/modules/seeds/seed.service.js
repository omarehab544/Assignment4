const { db } = require("../../DB/connectionDB.js");

const seed = async (req, res) => {
  try {
    // a. Add supplier 'FreshFoods'
    const supplierQuery = `INSERT INTO suppliers (SupplierName, ContactNumber) VALUES (?, ?)`;
    const [supplierResult] = await db.execute(supplierQuery, ['FreshFoods', '01001234567']);
    const supplierId = supplierResult.insertId;

    // b. Insert the three products provided by 'FreshFoods'
    const productQuery = `INSERT INTO products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)`;
    
    const [milkResult] = await db.execute(productQuery, ['Milk', 15.00, 50, supplierId]);
    const milkId = milkResult.insertId;

    await db.execute(productQuery, ['Bread', 10.00, 30, supplierId]);
    await db.execute(productQuery, ['Eggs', 20.00, 40, supplierId]);

    // c. Add a record for the sale of 2 units of 'Milk' made on '2025-05-20'
    const saleQuery = `INSERT INTO sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)`;
    await db.execute(saleQuery, [milkId, 2, '2025-05-20']);

    return res.status(201).json({ message: "Data seeded successfully!" });
  } catch (err) {
    return res.status(500).json({ message: "Error seeding data", error: err.message });
  }
};

module.exports = seed;