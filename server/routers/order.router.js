const orderRouter = require("express").Router();
const { authUser, authorizeRoles } = require("../middlewares/auth");
const { createOrder, getAllOrder, deleteOrder, getSingleOrder, updateOrder } = require("../controllers/order.controller");

orderRouter.post("/create", authUser, createOrder);
orderRouter.get("/read", authUser, getAllOrder);
orderRouter.delete("/delete/:orderId", authUser, deleteOrder);
orderRouter.put("/update/:orderId", authUser, authorizeRoles("admin"), updateOrder);

module.exports = orderRouter;