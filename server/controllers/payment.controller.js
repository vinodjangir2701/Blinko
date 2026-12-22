const OrderModel = require("../models/order.model");
const { sendSuccess, sendCreated, sendUpdated, sendNoContent, sendBadRequest, sendUnauthorized, sendForbidden, sendNotFound, sendConflict, sendValidationError, sendServerError, } = require("../utils/response");
const { sendOrderMail } = require('../utils/mailOtp');
const razorpayInstance = require('../config/razorpay')

const crypto = require("crypto");

const createRazorpayOrder = async (req, res) => {
  try {
    const { orderId } = req.body;

    // Find existing MongoDB order
    const order = await OrderModel.findOne({ _id: orderId, user: req.user._id });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.paymentMethod !== "Online") {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method",
      });
    }

    if (order.paymentStatus === "paid") {
      return res.status(400).json({
        success: false,
        message: "Order already paid",
      });
    }

    // Amount should come from your database
    const amount = Math.round(order.finalTotal * 100);

    if (!Number.isSafeInteger(amount) || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid order amount",
      });
    }

    const options = {
      amount,
      currency: "INR",
      receipt: order._id.toString(),
    };

    // Create Razorpay order
    const razorpayOrder = await razorpayInstance.orders.create(options);

    // Save Razorpay order ID in MongoDB
    order.payment.razorpay_OrderId = razorpayOrder.id;      // razorpayOrder(id, amount, currency, receipt )
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Razorpay order created",
      razorpayOrder,
      key: process.env.RAZORPAY_KEY_ID,
    });

  }
  catch (error) {
    console.error(`payment failed - ${err?.error.description}`, error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const verifyRazorpayPayment = async (req, res) => {
  try {
    const {
      orderId,
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
    } = req.body;


    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment details are missing",
      });
    }

    // Find order using Razorpay Order ID
    const order = await OrderModel.findOne({ "payment.razorpay_OrderId": razorpay_order_id, user: req.user._id });


    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Prevent duplicate payment processing
    if (order.paymentStatus === "paid") {
      return res.status(200).json({
        success: true,
        message: "Payment already verified",
        order,
      });
    }

    // Generate signature using stored Razorpay Order ID
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${order.payment.razorpay_OrderId}|${razorpay_payment_id}`)
      .digest("hex");

    // Timing-safe signature comparison
    const signatureBuffer = Buffer.from(generatedSignature, "hex");
    const receivedSignatureBuffer = Buffer.from(razorpay_signature, "hex");

    const isValid = signatureBuffer.length === receivedSignatureBuffer.length &&
      crypto.timingSafeEqual(
        signatureBuffer,
        receivedSignatureBuffer
      );

    if (!isValid) {
      order.paymentStatus = "failed";
      await order.save();

      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    // Fetch actual payment status from Razorpay
    const payment = await razorpayInstance.payments.fetch(razorpay_payment_id);


    // Verify payment belongs to the same Razorpay order
    if (
      payment.order_id !== order.payment.razorpay_OrderId ||
      payment.amount !== Math.round(order.finalTotal * 100) ||
      payment.currency !== "INR"
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details do not match",
      });
    }

    // Update MongoDB order
    order.payment.razorpay_PaymentId = razorpay_payment_id;
    order.payment.razorpay_Signature = razorpay_signature;
    order.paymentStatus = "paid";
    order.orderStatus = "placed";
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      order,
    });

  } catch (error) {
    console.error("Razorpay Verification Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { createRazorpayOrder, verifyRazorpayPayment };


