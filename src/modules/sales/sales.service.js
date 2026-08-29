const { db } = require("../../DB/connectionDB.js");

const create_sale= async (req, res) => {
  const { productID, quantity } = req.body;
  const query = `INSERT INTO sales (ProductID, QuantitySold) VALUES (?, ?)`;

  try {
    const [result] = await db.execute(query, [productID, quantity]);

    if (result?.affectedRows > 0) {
      return res.status(201).json({ message: "Sale recorded successfully" });
    }
    return res.status(409).json({ message: "Failed to record sale" });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}
const get_all_sales=async (req, res) => {
  const query = `SELECT * FROM sales`;

  try {
    const [result] = await db.execute(query);

    if (result.length === 0) {
      return res.status(404).json({ message: "No sales found" });
    }
    return res.status(200).json({ message: "Done", sales: result });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}


const get_salesByProduct= async (req, res) => {
  const { productId } = req.params;
  const query = `SELECT * FROM sales WHERE ProductID = ?`;

  try {
    const [result] = await db.execute(query, [productId]);

    if (result.length === 0) {
      return res.status(404).json({ message: "No sales found for this product" });
    }
    return res.status(200).json({ message: "Done", sales: result });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}

const totalQuantity= async (req, res) => {
  const query = `
    SELECT ProductID, SUM(QuantitySold) AS TotalQuantitySold 
    FROM sales 
    GROUP BY ProductID
  `;
  
  try {
    const [result] = await db.execute(query);
    return res.status(200).json({ message: "Done", salesSummary: result });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}
const report=async (req, res) => {
  try {
    const [result] = await db.execute(`
      SELECT p.ProductName, s.QuantitySold, s.SaleDate 
      FROM sales s 
      JOIN products p ON s.ProductID = p.ProductID
    `);
    return res.status(200).json({ message: "Done", sales: result });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}
module.exports={create_sale,get_all_sales,get_salesByProduct,totalQuantity,report}