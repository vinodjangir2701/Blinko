const mongoose = require('mongoose')

const colorSchema = new mongoose.Schema({

    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    colorCode: {
      type: String,
      required: true, // "#FF5733"
    },

    status: {
      type: Boolean,
      default: true, // Active / Inactive
    },

     
    productIds: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'products',
          default: []
        }
      ]
  },
  {
    timestamps: true,
  })

const ColorModel = mongoose.model("colors", colorSchema)
module.exports = ColorModel;