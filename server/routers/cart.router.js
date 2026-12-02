const cartRouter = require("express").Router();
const { authUser } = require("../middlewares/auth");
const { getCart, mergeCart, saveCart  } = require("../controllers/cart.controller");
  

cartRouter.get("/", authUser, getCart);
cartRouter.post("/merge", authUser, mergeCart);
cartRouter.put("/", authUser, saveCart);
     
 
module.exports = cartRouter;