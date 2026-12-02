 
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
let cookieParser = require('cookie-parser')


app.use(express.json());
app.use(cors({ 
  origin: "http://localhost:3000",  // exact domain you will make the request from
  credentials: true                 // for cookies to work 
}));
app.use(cookieParser());
app.use(express.static(`./public`));                 
app.use("/api/category", require("./routers/category.router"));
app.use("/api/brand", require("./routers/brand.router"));
app.use("/api/color", require("./routers/color.router"));
app.use("/api/product", require("./routers/product.router.js"));
app.use("/api/auth", require("./routers/user.router.js"));
app.use("/api/cart", require("./routers/cart.router.js"));
app.use("/api/order", require("./routers/order.router.js"));


mongoose.connect(process.env.MONGO_URL).then(
  () => {
    app.listen( process.env.PORT, () => {
      console.log('Server is running on port', process.env.PORT);
    });
  }
).catch(
  (error) => {
    console.log(error.message);
  }
);



