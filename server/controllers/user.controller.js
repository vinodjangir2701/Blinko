const userModel = require("../models/user.model");
const Cryptr = require('cryptr');
const cryptr = new Cryptr(process.env.PASSCRYPTRKEY);
const { sendOtpMail } = require("../utils/mailOtp");
const jwt = require('jsonwebtoken');
const { sendSuccess, sendCreated, sendUpdated, sendNoContent, sendBadRequest, sendUnauthorized, sendForbidden, sendNotFound, sendConflict, sendValidationError, sendServerError, } = require("../utils/response");
const mongoose = require('mongoose');

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return sendConflict(res, "User already exists");
    }
    const encryptedPassword = cryptr.encrypt(password);
    const otp = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;
    const user = await userModel.create(
      {
        name,
        email,
        password: encryptedPassword,
        otp: otp,
        otpExpiry: new Date(Date.now() + 5 * 60 * 1000),
        isVerified: false
      });

    const mailRep = await sendOtpMail(email, otp);
    return sendCreated(res, "User created successfully", { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified });
  }
  catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

const verifyUser = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return sendNotFound(res, "User not found");
    }
    if (user.isVerified) {
      return sendBadRequest(res, "User already verified");
    }

    if (user.otp !== Number(otp)) {
      return sendBadRequest(res, "Invalid OTP");
    }
    if (user.otpExpiry < Date.now()) {
      return sendBadRequest(res, "OTP expired");
    }
    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;
    await user.save();
    return sendSuccess(res, "User verified successfully", { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified });
  }
  catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

// const resetOtp = async(req, res) => {
//   try {
//     const { id } = req.params;
//     const user = await userModel.findById(id);
//     if (!user) {
//       return sendNotFound(res, "User not found");
//     }
//     const otp = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;
//     user.otp = otp;
//     user.otpExpiry = new Date(Date.now() + 3 * 60 * 1000);
//     await user.save();
//     const mailRep = await sendOtpMail(user.email, otp);
//     return sendSuccess(res, "OTP sent successfully", { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified });
//   } 
//   catch (error) {
//     return sendServerError(res, "Internal Server Error", error.message);
//   }
// };

const readOtpTimer = async (req, res) => {
  try {
    const { email } = req.query;


    const user = await userModel.findOne({ email });
    if (!user) {
      return sendNotFound(res, "User not found");
    }
    if (user.otpExpiry < Date.now() || !user.otpExpiry) {
      return sendNoContent(res, "OTP expired");
    }
    return sendSuccess(res, "OTP Expiry Time fetched successfully", {
      id: user._id,
      name: user.name,
      email: user.email,
      isVerified: user.isVerified,
      otpExpiry: user.otpExpiry
    });

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const resendOtp = async (req, res) => {
  try {

    const { email } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return sendNotFound(res, "User not found");
    }

    const otp = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    await userModel.updateOne({ email }, { otp: otp, otpExpiry: otpExpiry });
    const mailRep = await sendOtpMail(email, otp);
    return sendSuccess(res, "OTP Update successfully", { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified });

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendBadRequest(res, "Email and Password is required");
    }

    const user = await userModel.findOne({ email }).select('+password');;
    if (!user) {
      return sendNotFound(res, "User not found");
    }
    if (!user.isVerified) {
      return sendBadRequest(res, "User not verified");
    }

    const decryptedPassword = cryptr.decrypt(user.password);

    if (password !== decryptedPassword) {
      return sendUnauthorized(res, "Invalid Password");
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.cookie('jwtCookie', token, {
      httpOnly: true,
      secure: false,
      // domain: ".vninepik.com",
      // path: "/",
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 दिन (milliseconds में!)
    });


    return sendSuccess(res, "User logged in successfully", { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified, status: user.status });

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const getUser = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User Find",
    user: req.user
  });
};

const logout = async (req, res) => {
  res.clearCookie("jwtCookie", {
    httpOnly: true,
    secure: false,
    // domain: ".vninepik.com",
    // path: "/",
    sameSite: "lax",
  });
  return res.status(200).json({ success: true, message: "User Logout" });
};

const addAddress = async (req, res) => {
  try {
    const { id } = req.user;
    const { phone, address, landmark, city, state, pincode, addressType } = req.body;
    const required = { phone, address, landmark, city, state, pincode, addressType };

    for (const [key, value] of Object.entries(required)) {
      if (typeof value !== "string" || !value.trim()) {
        return sendBadRequest(res, `${key} is required`);
      }
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      return sendBadRequest(res, "Phone Number must be 10 digits");
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      return sendBadRequest(res, "Pincode must be 6 digits");
    }


    const user = await userModel.findById(id);
    if (!user) {
      return sendNotFound(res, "User not found");
    }

    const userAddress = user.addresses || [];

    if (userAddress.length >= 18) {
      return sendBadRequest(res, "You can't add more than 3 addresses");
    }

    const newAddress = {
      type: addressType.trim(),
      phone: phone.trim(),
      address: address.trim(),
      landmark: String(landmark ?? "").trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
    }

    if (userAddress.some(
      (adrs) =>
        adrs.phone === newAddress.phone &&
        adrs.address === newAddress.address &&
        adrs.landmark === newAddress.landmark &&
        adrs.city === newAddress.city &&
        adrs.state === newAddress.state &&
        adrs.pincode === newAddress.pincode)) {
      return sendBadRequest(res, "address already exists");
    }

    user.addresses.push(newAddress);
    await user.save();
    return sendCreated(res, "Address added successfully");

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const deleteAddress = async (req, res) => {
  try {
    const { id } = req.user
    const { id: addressId } = req.params;

    if (!mongoose.isValidObjectId(addressId)) {
      return sendBadRequest(res, "Invalid address id");
    }

    const result = await userModel.updateOne({ _id: id }, { $pull: { addresses: { _id: addressId } } });

    if (result.modifiedCount === 0) {
      return sendNotFound(res, "Address not found");
    }

    return sendSuccess(res, "Address deleted successfully");
  } catch (error) {
    console.log(error);
    return sendServerError(res, error);
  }
}


module.exports = { register, verifyUser, readOtpTimer, resendOtp, login, getUser, logout, addAddress, deleteAddress };