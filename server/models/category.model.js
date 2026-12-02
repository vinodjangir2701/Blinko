const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  image: {
    type: String,
    default: null,
  },
  status: {
    type: Boolean,
    default: true
  },
  is_home: {
    type: Boolean,
    default: false
  },
  is_top: {
    type: Boolean,
    default: false
  },
  is_popular: {
    type: Boolean,
    default: false
  },
}, {
  timestamps: true
})

const CategoryModel = mongoose.model("categories", categorySchema)
module.exports = CategoryModel;