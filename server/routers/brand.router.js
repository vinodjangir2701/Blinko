const brandRouter = require("express").Router();
const fileuploder = require("express-fileupload");
const {create, read, getById, statusUpdate, deleteBrand, readbySlug, updateBrand, bulkCreateBrand, deleteSelectedBrand} = require("../controllers/brand.controller");

brandRouter.post("/create", fileuploder({createParentPath : true}), create);    ///  --  api/brand/create
brandRouter.get("/", read);
brandRouter.get("/:id", getById);

brandRouter.post("/bulk-create", fileuploder({createParentPath : true}), bulkCreateBrand);

brandRouter.patch("/status-update/:id", statusUpdate);
brandRouter.get("/slug/:slug", readbySlug);     ///  --  api/brand/slug
brandRouter.delete("/delete/:id", deleteBrand);     ///  --  api/brand/delete/ndcsiodh468
brandRouter.delete("/delete-selected", deleteSelectedBrand);     ///  --  api/brand/delete/ndcsiodh468
brandRouter.put("/update/:slug", fileuploder({createParentPath : true}), updateBrand);     ///  --  api/brand/update/mobile-phone

module.exports = brandRouter;