const orderRouter = require("express").Router();
const { authUser, authorizeRoles } = require("../middlewares/auth");
const { createOrder, getAllOrder, getSingleOrder, updateOrder, deleteOrder } = require("../controllers/order.controller");

orderRouter.post("/create", authUser, createOrder);
orderRouter.get("/read", authUser, getAllOrder);
 
 
module.exports = orderRouter;