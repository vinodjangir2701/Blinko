require('dotenv').config();
process.env.BASE_URL = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
const express = require('express');
const cors = require('cors');
const app = express();
let cookieParser = require('cookie-parser')
const mongoose = require('mongoose');
const helmet = require('helmet');

app.use(express.json());

app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_URL,   
  credentials: true                  
}));

app.use(cookieParser());
app.use(express.static('./public', {
  setHeaders: (res) => {
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  },
}));

app.get("/", (res, req) => {
  res.send("API is running")
})

app.use("/api/category", require("./routers/category.router"));
app.use("/api/brand", require("./routers/brand.router"));
app.use("/api/color", require("./routers/color.router"));
app.use("/api/product", require("./routers/product.router.js"));
app.use("/api/auth", require("./routers/user.router.js"));
app.use("/api/cart", require("./routers/cart.router.js"));
app.use("/api/order", require("./routers/order.router.js"));
app.use("/api/payment", require("./routers/payment.router.js"))
app.use("/api/location", require("./routers/location.router"));


app.listen(process.env.PORT || 5000, () => {
  console.log('Server is running on port', process.env.PORT);
});


mongoose.connect(process.env.MONGO_URL || process.env.MONGODB_URI).then(() => {
    console.log("MongoDB Connected Successfully");
  }
).catch((error) => {
    console.error("MongoDB Connection Error:", error);
  }
);