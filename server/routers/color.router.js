const colorRouter = require("express").Router();
const {create, read, getById, statusUpdate, deleteColor, readbySlug, updateColor} = require("../controllers/color.controller");
const { authUser, authorizeRoles } = require("../middlewares/auth");

colorRouter.get("/", read);
colorRouter.get("/:id", getById);
colorRouter.get("/slug/:slug", readbySlug);     ///  --  api/color/slug

colorRouter.use(authUser, authorizeRoles("admin"));

colorRouter.post("/create", create);    ///  --  api/color/create
colorRouter.patch("/status-update/:id", statusUpdate);
colorRouter.delete("/delete/:id", deleteColor);     ///  --  api/color/delete/ndcsiodh468
colorRouter.put("/update/:slug", updateColor);     ///  --  api/color/update/mobile-phone

module.exports = colorRouter;