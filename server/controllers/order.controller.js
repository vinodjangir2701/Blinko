const mongoose = require('mongoose')
const CartModel = require("../models/cart.model");
const OrderModel = require("../models/order.model");
const { sendSuccess, sendCreated, sendUpdated, sendNoContent, sendBadRequest, sendUnauthorized, sendForbidden, sendNotFound, sendConflict, sendValidationError, sendServerError, } = require("../utils/response");
const { sendOrderMail } = require('../utils/mailOtp');

const createOrder = async (req, res) => {
  try {
    const { id } = req.user;
    const email = req.user.email;
    const { shippingAddress, paymentMethod, ProductImgBaseUrl } = req.body;

    // STEP 3: Validate shipping address
    const requiredFields = [
      "type",
      "phone",
      "landmark",
      "city",
      "state",
      "pincode",
    ];

    if (!shippingAddress || requiredFields.some((field) => typeof shippingAddress[field] !== "string" || !shippingAddress[field].trim())) {
      return sendBadRequest(res, "Please provide complete shipping address");
    }

    // STEP 4: Validate payment method
    if (!["COD", "Online"].includes(paymentMethod)) {
      return sendBadRequest(res, "Invalid payment method");
    }

    // STEP 5: Find user's cart
    const cart = await CartModel.findOne({ user: id }).populate("items.product");
    if (!cart || cart.items.length === 0) return sendBadRequest(res, "Your cart is empty");


    let originalTotal = 0;
    let finalTotal = 0;
    const orderItems = [];

    for (const item of cart.items) {

      const product = item.product;
      if (!product) return sendBadRequest(res, "One or more products are unavailable");
      const quantity = item.quantity;

      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return sendBadRequest(res, "Invalid product quantity");
      }

      const originalPrice = Number(product.originalPrice);
      const finalPrice = Number(product.finalPrice);

      if (!Number.isFinite(originalPrice) || !Number.isFinite(finalPrice) || originalPrice < 0 || finalPrice < 0 || finalPrice > originalPrice) {
        return sendBadRequest(res, "Invalid product price");
      }

      // Calculate totals
      originalTotal += originalPrice * quantity;
      finalTotal += finalPrice * quantity;

      // Product snapshot
      orderItems.push({
        product: product._id,
        name: product.name,
        thumbnail: ProductImgBaseUrl + product.thumbnail,
        originalPrice,
        finalPrice,
        quantity,
      });
    }

    if (!mongoose.isValidObjectId(id)) return sendNotFound(res, "UserId not valid found");


    // STEP 7: Create order
    const order = await OrderModel.create({
      user: id,
      items: orderItems,
      shippingAddress:
      {
        name: req.user?.name,
        type: shippingAddress?.type?.trim(),
        phone: shippingAddress?.phone?.trim(),
        address: shippingAddress?.address?.trim(),
        landmark: shippingAddress?.landmark?.trim(),
        city: shippingAddress?.city?.trim(),
        state: shippingAddress?.state?.trim(),
        pincode: shippingAddress?.pincode?.trim(),
      },
      originalTotal,
      finalTotal,
      paymentMethod,
      paymentStatus: "pending",
      orderStatus: "placed",
    });

    // STEP 8: Empty user's cart
    cart.items = [];
    await cart.save();
    await sendOrderMail(email, order);

    if (paymentMethod === "COD") {
      return sendCreated(res, "Order placed successfully", order);
    }
    else if (paymentMethod === "Online") {

      return sendCreated(res, "Order placed successfully", order);


      // var options = {
      //   amount: originalTotal,  // Amount is in currency subunits. originalTotal
      //   currency: "INR",
      //   receipt: order._id
      // };

      // instance.orders.create(options, async function (err, razorpayOrder) {
      //   if (err) {
      //     return res.status(400).json({ success: false, message: `payment failed - ${err?.error.description}` })
      //   }
      //    order.payment.razorpay_OrderId = razorpayOrder.id
      //   await order.save();

      //   return sendSuccess(res, "Payment success", {
      //     orderId: razorpayOrder.receipt,
      //     razorpay_OrderId: razorpayOrder.id,
      //     key: process.env.RAZORPAY_KEY_ID,
      //     paymentMethod,
      //     order,
      //   })
      // });

    }

  } catch (error) {
    console.error("Create Order Error:", error);
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

const getAllOrder = async (req, res) => {
  try {
    const orders = await OrderModel.find({ user: req.user._id });
    return sendSuccess(res, "Orders fetched successfully", orders);
  } catch (error) {
    console.error("Get Orders Error:", error);
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

const deleteOrder = async (req, res) => {

  const { orderId } = req.params;
  try {
    const order = await OrderModel.findOneAndDelete({ _id: orderId, user: req.user._id });
    if (!order) {
      return sendNotFound(res, "Order not found");
    }
    return sendSuccess(res, "Order deleted successfully", order);
  } catch (error) {
    console.error("Delete Order Error:", error);
    return sendServerError(res, "Internal Server Error", error.message);
  }
};


const updateOrder = async (req, res) => {
  const { orderId } = req.params;
  const { orderStatus, paymentStatus } = req.body;

  try {
    const order = await OrderModel.findByIdAndUpdate(
      orderId,
      { orderStatus, paymentStatus },
      { new: true }
    );
    if (!order) {
      return sendNotFound(res, "Order not found");
    }
    return sendSuccess(res, "Order updated successfully", order);
  } catch (error) {
    console.error("Update Order Error:", error);
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

module.exports = { createOrder, getAllOrder, deleteOrder, updateOrder };
