const{Router}=require("express");
const { create_sale, get_all_sales, get_salesByProduct, totalQuantity ,report} = require("./sales.service.js");
const salesRouter=Router();

salesRouter.post("/create",create_sale);
salesRouter.get("/",get_all_sales);
salesRouter.get("/product/:productId",get_salesByProduct);

salesRouter.get("/total-quantity",totalQuantity);
salesRouter.get("/report",report );

module.exports = salesRouter;