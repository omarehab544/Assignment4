const { Router } = require("express");
const seed = require("./seed.service.js");

const seedRouter = Router();


seedRouter.post("/",seed ); 

module.exports=seedRouter