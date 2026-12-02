const mongoose = require('mongoose');

const brandSchema = new mongoose.Schema({
  name:{
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  slug:{
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  image:{
    type: String,
    default: null
  },
  status:{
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
  categoryIds:[
    {
    type: mongoose.Schema.Types.ObjectId,
    ref: "categories",
    default: [],
    }
  ],
}, {

  timestamps: true

})
const BrandModel = mongoose.model("brands", brandSchema);
module.exports = BrandModel;