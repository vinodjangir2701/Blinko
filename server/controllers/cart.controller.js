const mongoose = require("mongoose");
const CartModel = require("../models/cart.model");
const { sendSuccess, sendBadRequest, sendServerError } = require("../utils/response");

// DB का cart → frontend वाले shape में (product का data + quantity)
const formatCart = async (userId) => {
  const cart = await CartModel.findOne({ user: userId }).populate("items.product").populate("wishlist");
  if (!cart) return { cartItems: [], wishlistItems: [] };

  return {
    cartItems: cart.items.filter((item) => item.product).map((item) => ({ ...item.product.toObject(), quantity: item.quantity })),  //{ _id: "1", name: "दूध", finalPrice: 50, quantity: 2 }
    wishlistItems: cart.wishlist.filter(Boolean).map((p) => p.toObject()),
  };
};





// GET /api/cart
const getCart = async (req, res) => {
  try {
    const data = await formatCart(req.user._id);
    return sendSuccess(res, "Cart fetched", data);
  } catch (error) {
    console.log(error);
    return sendServerError(res, error);
  }
};

// POST /api/cart/merge  (login के समय localStorage वाला cart जोड़ना)
const mergeCart = async (req, res) => {
  try {

    const { cartItems = [], wishlistItems = [] } = req.body;

    if (!Array.isArray(cartItems) || !Array.isArray(wishlistItems)) {
      return sendBadRequest(res, "cartItems and wishlistItems must be arrays");
    }

    let cart = await CartModel.findOne({ user: req.user?._id });
    if (!cart) cart = new CartModel({ user: req.user._id, items: [], wishlist: [] });       // first time user create a new cart in db 

    for (const item of cartItems) {
      if (!mongoose.isValidObjectId(item?._id)) continue;        
      const qty = Math.min(Number(item.quantity) || 1, 10);

      const existing = cart.items.find((item) => item.product.equals(item._id));
      if (existing) existing.quantity = Math.min(existing.quantity + qty, 10);
      else cart.items.push({ product: item._id, quantity: qty });
    }

    for (const wishitem of wishlistItems) {
      if (!mongoose.isValidObjectId(wishitem?._id)) continue;
      if (!cart.wishlist.some((id) => id.equals(wishitem._id))) cart.wishlist.push(wishitem._id);
    }

    await cart.save();
    const data = await formatCart(req.user._id);
    return sendSuccess(res, "Cart merged", data);
  } catch (error) {
    console.log(error);
    return sendServerError(res, error);
  }
};

// PUT /api/cart  (login के बाद हर बदलाव पर पूरा cart बदलना)
const saveCart = async (req, res) => {
  try {
    const { cartItems = [], wishlistItems = [] } = req.body;

    if (!Array.isArray(cartItems) || !Array.isArray(wishlistItems)) {
      return sendBadRequest(res, "cartItems and wishlistItems must be arrays");
    }

    const items = cartItems
      .filter((item) => mongoose.isValidObjectId(item?._id))
      .map((item) => ({ product: item._id, quantity: Math.min(Number(item.quantity) || 1, 10) }));
    const wishlist = wishlistItems
      .filter((w) => mongoose.isValidObjectId(w?._id))
      .map((w) => w._id);

    await CartModel.findOneAndUpdate(
      { user: req.user._id },
      { items, wishlist },
      { upsert: true }
    );
    return sendSuccess(res, "Cart saved");
  } catch (error) {
    console.log(error);
    return sendServerError(res, error);
  }
};

module.exports = { getCart, mergeCart, saveCart };