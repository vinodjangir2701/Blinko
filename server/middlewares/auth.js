var jwt = require('jsonwebtoken');
const UserModel = require("../models/user.model");

const authUser = async (req, res, next) => {
  try {
    let token = req.cookies?.jwtCookie;      // 1. Browser से आई request: cookie में token

    if (!token) {
      token = req.headers.authorization?.replace("Bearer ", "");       // 2. Server-side (Next.js) से आई request: cookie नहीं होती, header में token
    }

    if (!token) {
      return res.status(401).send({
        status: false,
        message: "User : Access-Token not found"
      });
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const user = await UserModel.findById(decode.id);   
    if (!user) {
      return res.status(401).send({ status: false, message: "user not found" });
    }

    req.user = user;
    next();
    
  } catch (err) {
    return res.status(401).send({ status: false, message: "authjs - Invalid or expired token" });
  }
};

function authorizeRoles(...roles) {
  return (req, res, next) => {

    if (!roles.includes(req.user.role)) {
      return res.status(403).send({
        status: false,
        message: "Unauthorized Admin : Access Denied for user"
      });
    }
    next();
  }
}




module.exports = { authUser, authorizeRoles }