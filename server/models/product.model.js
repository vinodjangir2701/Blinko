const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({

  name: {
    type: String,
    unique: true,
    maxLenght: 50,
  },
  slug: {
    type: String,
    unique: true,
    default: null,
  },
  shortDescription: {
    type: String,
    default: null,
  },
  longDescription: {
    type: String,
    default: null,
  },
  originalPrice: {
    type: Number,
    default: null,
  },
  discountPercentage: {
    type: Number,
    default: null
  },
  finalPrice: {
    type: Number,
    default: null,
  },
  brandId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'brands'
  },
  categoryIds: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'categories'
    }
  ],
  colorIds: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'colors'
    }
  ],
  images: [
    {
      type: String,
      default: null
    }
  ],
  thumbnail: {
    type: String,
    default: null
  },
  top_Selling: {
    type: Boolean,
    default: false
  },
  status: {
    type: Boolean,
    default: true
  }

}, {
  timestamps: true
})

const ProductModel = mongoose.model("products", productSchema)
module.exports = ProductModel;