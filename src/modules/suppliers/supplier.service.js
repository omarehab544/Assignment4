const { db } = require("../../DB/connectionDB.js");

const create_supplier=async (req, res) => {
  const { supplierName, contactNumber } = req.body;
  const query = `INSERT INTO suppliers (SupplierName, ContactNumber) VALUES (?, ?)`;

  try {
    const [result] = await db.execute(query, [supplierName, contactNumber]);

    if (result?.affectedRows > 0) {
      return res.status(201).json({ message: "Supplier created successfully" });
    }
    return res.status(409).json({ message: "Failed to create supplier" });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}
 const get_all_suppliers=async (req, res) => {
  const query = `SELECT * FROM suppliers`;

  try {
    const [result] = await db.execute(query);

    if (result.length === 0) {
      return res.status(404).json({ message: "No suppliers found" });
    }
    return res.status(200).json({ message: "Done", suppliers: result });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}
const update_supplier= async (req, res) => {
  const { id } = req.params;
  const { supplierName, contactNumber } = req.body;
  const query = `UPDATE suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?`;

  try {
    const [result] = await db.execute(query, [supplierName, contactNumber, id]);

    if (result?.affectedRows === 0) {
      return res.status(404).json({ message: "Supplier not found or no changes made" });
    }
    return res.status(200).json({ message: "Supplier updated successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}

const delete_supplier= async (req, res) => {
  const { id } = req.params;
  const query = `DELETE FROM suppliers WHERE SupplierID = ?`;

  try {
    const [result] = await db.execute(query, [id]);

    if (result?.affectedRows === 0) {
      return res.status(404).json({ message: "Supplier not found" });
    }
    return res.status(200).json({ message: "Supplier deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}

const changeContactNo= async (req, res) => {
  const query = `ALTER TABLE suppliers MODIFY COLUMN ContactNumber VARCHAR(15)`;
  try {
    await db.execute(query);
    return res.status(200).json({ message: "ContactNumber modified to VARCHAR(15) successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}

const f_letter=async (req, res) => {
  try {
    const [result] = await db.execute("SELECT * FROM suppliers WHERE SupplierName LIKE 'F%'");
    return res.status(200).json({ message: "Done", suppliers: result });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}
module.exports={create_supplier,get_all_suppliers,update_supplier,delete_supplier,changeContactNo,f_letter}