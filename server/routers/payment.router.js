const paymentRouter = require("express").Router();
const { authUser } = require("../middlewares/auth");
const { createRazorpayOrder, verifyRazorpayPayment } = require("../controllers/payment.controller");

paymentRouter.post("/create-order", authUser, createRazorpayOrder);
paymentRouter.post("/verify-payment", authUser, verifyRazorpayPayment);
 
module.exports = paymentRouter;