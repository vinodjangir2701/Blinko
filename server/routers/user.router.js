const userRouter = require("express").Router();
const { authUser } = require("../middlewares/auth");
const { register, login, verifyUser, readOtpTimer, resendOtp, getUser, logout, addAddress, deleteAddress } = require("../controllers/user.controller");

userRouter.post("/register", register);     
userRouter.post("/login", login);     
userRouter.post("/verifyUser", verifyUser);     
userRouter.get("/readOtpTimer", readOtpTimer);     
userRouter.patch("/resendOtp", resendOtp);     
userRouter.post("/logout", logout);     

userRouter.post("/address", authUser, addAddress);     
userRouter.delete("/address/:id", authUser, deleteAddress);     


userRouter.get("/getUser", authUser, getUser);     
module.exports = userRouter;