require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
let cookieParser = require('cookie-parser')
const mongoose = require('mongoose');

const dns = require('node:dns');
dns.setServers([
  "8.8.8.8",
  "8.8.4.4",
  "10.194.244.179",
  "192.168.0.1"
]);


app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000",  // exact domain you will make the request from
  credentials: true                 // for cookies to work 
}));

app.get("/", (res, req) => {
  res.send("API is running")
})


app.use(cookieParser());
app.use(express.static(`./public`));
app.use("/api/category", require("./routers/category.router"));
app.use("/api/brand", require("./routers/brand.router"));
app.use("/api/color", require("./routers/color.router"));
app.use("/api/product", require("./routers/product.router.js"));
app.use("/api/auth", require("./routers/user.router.js"));
app.use("/api/cart", require("./routers/cart.router.js"));
app.use("/api/order", require("./routers/order.router.js"));

app.use("/api/payment", require("./routers/payment.router.js"))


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


 



