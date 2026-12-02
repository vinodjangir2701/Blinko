
const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    // Basic Information
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      // required: true,
      trim: true,
    },

    // Authentication
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },

    // Profile Information
    avatar: {
      type: String,
      default: "",
    },

    dateOfBirth: {
      type: Date,
      default: null,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other", ""],
      default: "",
    },

    // Account Settings
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    otp: {
      type: Number,
      default: null,
    },

    otpExpiry: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active",
    },
    // Saved Addresses
    addresses: {
      type: [
        {
          type: {
            type: String,
            enum: ["Home", "Office", "Other"],
            default: "Home",
          },

          name: {
            type: String,
            trim: true,
            // required: true,
          },

          phone: {
            type: String,
            trim: true,
            required: true,
          },

          address: {
            type: String,
            trim: true,
            required: true,
          },

          landmark: {
            type: String,
            trim: true,
            default: "",
          },

          city: {
            type: String,
            trim: true,
            required: true,
          },

          state: {
            type: String,
            trim: true,
            required: true,
          },

          pincode: {
            type: String,
            trim: true,
            required: true,
          },

          country: {
            type: String,
            trim: true,
            default: "India",
          },

          isDefault: {
            type: Boolean,
            default: false,
          },
        
        }
      ],
      default: [],
    },
  },
{
  timestamps: true,
  }
);


const UserModel = mongoose.model("users", userSchema)
module.exports = UserModel;
