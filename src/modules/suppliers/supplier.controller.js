const { Router } = require("express");
const { create_supplier, get_all_suppliers, update_supplier, delete_supplier, changeContactNo, f, f_letter } = require("./supplier.service.js"); 
const supplierRouter = Router();


supplierRouter.post("/create", create_supplier);
supplierRouter.get("/", get_all_suppliers);
supplierRouter.put("/:id", update_supplier);
supplierRouter.delete("/:id", delete_supplier);
supplierRouter.patch("/change-contact", changeContactNo);// Change ContactNumber to VARCHAR(15) in suppliers table
supplierRouter.get("/f", f_letter);

module.exports = supplierRouter;