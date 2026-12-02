const productRouter = require("express").Router();
const fileuploder = require("express-fileupload");
const {create, read, getById, statusUpdate, deleteProduct, readbySlug, updateProduct, deleteImage, bulkCreateProduct, deleteSelectedProduct} = require("../controllers/product.controller");

productRouter.post("/create", fileuploder({createParentPath : true}), create);    ///  --  api/product/create
productRouter.get("/", read);
productRouter.get("/:id", getById);
productRouter.patch("/status-update/:id", statusUpdate);
productRouter.get("/slug/:slug", readbySlug);     ///  --  api/product/slug
productRouter.delete("/delete/:id", deleteProduct);     ///  --  api/product/delete/ndcsiodh468
productRouter.put("/update/:id", fileuploder({createParentPath : true}), updateProduct);     ///  --  api/product/update/mobile-phone
productRouter.delete("/delete-image/:id", deleteImage);     ///  --  api/product/delete-image/ndcsiodh468

productRouter.delete("/delete-selected", deleteSelectedProduct);  
productRouter.post("/bulk-create", fileuploder({createParentPath : true}), bulkCreateProduct);

module.exports = productRouter;