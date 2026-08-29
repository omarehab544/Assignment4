const { db } = require("../../DB/connectionDB.js")

const create_product= async (req,res)=>{
const{name,price,stockQuantity,supplierID}=req.body
const query=`insert into products (ProductName,Price,StockQuantity,SupplierID) values(?,?,?,?)`
try{
const[result]= await db.execute(query,[name,price,stockQuantity,supplierID])

if(result?.affectedRows>0){
return res.status(201).json({message:"Product Created"})

}
return res.status(409).json({message:"Failed to create product"})

}catch(err){
  if(err){
    return res.status(500).json({message:"Error",err})

  }

}
}

const all_products=async (req, res) => {
  const query = `SELECT * FROM products`;

  try {
    const [result] = await db.execute(query);

    if (result.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }

    return res.status(200).json({ message: "Done", products: result });

  } catch (err) {
    return res.status(500).json({ message: "Error", err: err.message });
  }
};

const get_product_by_id= async (req,res)=>{
const{id}=req.params
const query=`select * from products where ProductID= ?`
try{
const[result]= await db.execute(query,[id])

if(result?.length==0){
return res.status(404).json({ message: "No products found" })

}
return res.status(201).json({message:"Done", product: result[0]})

}catch(err){
  if(err){
    return res.status(500).json({message:"Error",err:err.message})

  }

}
}

const update_product= async (req, res) => {
  const { id } = req.params;
  const { name, price, stockQuantity, supplierID } = req.body;

  const query = `UPDATE products 
                 SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? 
                 WHERE ProductID = ?`;

  try {
    const [result] = await db.execute(query, [name, price, stockQuantity, supplierID, id]);

    if (result?.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found or no changes made" });
    }

    return res.status(200).json({ message: "Product updated successfully" });

  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}
const delete_product=async (req, res) => {
  const { id } = req.params;
  const query = `DELETE FROM products WHERE ProductID = ?`;

  try {
    const [result] = await db.execute(query, [id]);


    if (result?.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({ message: "Product deleted successfully" });

  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}
const addCategory=async (req, res) => {
  const query = `ALTER TABLE products ADD COLUMN Category VARCHAR(100)`;
  try {
    await db.execute(query);
    return res.status(200).json({ message: "Category column added successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}
const remove_category_colomn=async (req, res) => {
  const query = `ALTER TABLE products DROP COLUMN Category`;
  try {
    await db.execute(query);
    return res.status(200).json({ message: "Category column removed successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}

const addConstraint= async (req, res) => {
  const query = `ALTER TABLE products MODIFY COLUMN ProductName VARCHAR(255) NOT NULL`;
  try {
    await db.execute(query);
    return res.status(200).json({ message: "NOT NULL constraint added to ProductName successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}

const updateBreadPrice=async (req, res) => {
  const query = `UPDATE products SET Price = 25.00 WHERE ProductName = 'Bread'`;
  try {
    const [result] = await db.execute(query);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product 'Bread' not found" });
    }
    return res.status(200).json({ message: "Bread price updated to 25.00 successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Error updating price", error: err.message });

  }
}
const deleteEggs= async (req, res) => {
  const query = `DELETE FROM products WHERE ProductName = 'Eggs'`;
  try {
    const [result] = await db.execute(query);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product 'Eggs' not found" });
    }
    return res.status(200).json({ message: "Product 'Eggs' deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Error deleting product", error: err.message });

  }
}

const highestStock= async (req, res) => {
  const query = `SELECT * FROM products ORDER BY StockQuantity DESC LIMIT 1`;
  try {
    const [result] = await db.execute(query);
    return res.status(200).json({ message: "Done", product: result[0] || null });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });

  }
}
const noSold=async (req, res) => {
  try {
    const [result] = await db.execute(`
      SELECT p.* 
      FROM products p 
      LEFT JOIN sales s ON p.ProductID = s.ProductID 
      WHERE s.ProductID IS NULL
    `);
    return res.status(200).json({ message: "Done", products: result });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
}



module.exports={create_product,all_products,get_product_by_id,update_product,delete_product,addCategory,remove_category_colomn,addConstraint,updateBreadPrice,deleteEggs,highestStock,noSold};
