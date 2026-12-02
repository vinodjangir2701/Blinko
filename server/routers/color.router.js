const colorRouter = require("express").Router();
const {create, read, getById, statusUpdate, deleteColor, readbySlug, updateColor} = require("../controllers/color.controller");

colorRouter.post("/create", create);    ///  --  api/color/create
colorRouter.get("/", read);
colorRouter.get("/:id", getById);
colorRouter.patch("/status-update/:id", statusUpdate);
colorRouter.get("/slug/:slug", readbySlug);     ///  --  api/color/slug
colorRouter.delete("/delete/:id", deleteColor);     ///  --  api/color/delete/ndcsiodh468
colorRouter.put("/update/:slug", updateColor);     ///  --  api/color/update/mobile-phone

module.exports = colorRouter;