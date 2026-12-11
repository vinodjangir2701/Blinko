const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    items: [
      {
        _id: false,
        product: { type: mongoose.Schema.Types.ObjectId, ref: "products", required: true },
        name: { type: String, required: true },
        thumbnail: String,
        originalPrice: { type: Number, required: true },
        finalPrice: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1, max: 10 },
      },
    ],


    shippingAddress: {
      name: { type: String, required: true },
      type: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      landmark: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },


    originalTotal: {
      type: Number,
      required: true
    },

    finalTotal: {
      type: Number,
      required: true
    },

    paymentMethod: {
      type: String,
      enum: ["COD", "Online"],
      required: true
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },

    payment: {
      razorpay_OrderId: {
        type: String,
        default: null,
      },
      razorpay_PaymentId: {
        type: String,
        default: null,
      },
      razorpay_Signature: {
        type: String,
        default: null,
      },
    },

    orderStatus: {
      type: String,
      enum: ["placed", "confirmed", "shipped", "delivered", "cancelled"],
      default: "placed",
    },
  },
  { timestamps: true }
);

const OrderModel = mongoose.model("orders", orderSchema);
module.exports = OrderModel;