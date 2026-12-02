const mongoose = require('mongoose')

const cartSchema = new mongoose.Schema({


  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",            
    required: true,
    unique: true,          // एक user का एक ही cart document
  },

  items: [
    {
      _id: false,
      product: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: "products" 
      }, 
      quantity: {
        type: Number,
        default: 1,
        min: 1, max: 10
      },
    },
  ],

  wishlist: [
    { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "products" 
    }],

});

const CartModel = mongoose.model("Cart", cartSchema);
module.exports = CartModel