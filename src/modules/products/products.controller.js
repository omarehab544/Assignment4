const { Router } = require("express");
const { create_product, all_products, get_product_by_id, update_product, delete_product, addCategory, remove_category_colomn, addConstraint, updateBreadPrice, deleteEggs, highestStock, noSold } = require("./products.service.js");
const productRouter = Router();

productRouter.post("/create", create_product);
productRouter.get("/", all_products);
productRouter.get("/:id", get_product_by_id);
productRouter.put("/:id", update_product);
productRouter.delete("/:id", delete_product);
productRouter.patch("/add-category",addCategory );// Add category
productRouter.patch("/remove-category",remove_category_colomn );// Remove the Category column from the Products table
productRouter.patch("/product-name-not-null",addConstraint)// Add a NOT NULL constraint to ProductName

// الاول seedsالحته ديه عشان تشتغل لازم اشغل ال
productRouter.patch("/update-bread-price", updateBreadPrice); // Update bread price
productRouter.delete("/delete-eggs",deleteEggs);// Delete eggs
productRouter.get("/highest-stock",highestStock);
productRouter.get("/never-sold",noSold );


module.exports = productRouter;