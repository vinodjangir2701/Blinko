const categoryRouter = require("express").Router();
const fileuploder = require("express-fileupload");
const { authUser, authorizeRoles } = require("../middlewares/auth");
const {create, read, getById, statusUpdate, deleteCategory, readbySlug, updateCategory, bulkCreateCategory, deleteSelectedCategory} = require("../controllers/category.controller");

// categoryRouter.post("/create", fileuploder({createParentPath : true}), authUser, authorizeRoles("admin", "super-admin"), create);    ///  --  api/category/create
// categoryRouter.get("/", read);
// categoryRouter.get("/:id", getById);
// categoryRouter.post("/bulk-create", fileuploder({createParentPath : true}), authUser, authorizeRoles("admin", "super-admin"), bulkCreateCategory);
// categoryRouter.patch("/status-update/:id", authUser, authorizeRoles("admin", "super-admin"), statusUpdate);         // custom middleware for authentication 
// categoryRouter.get("/slug/:slug", readbySlug);                                                                     ///  --  api/category/slug
// categoryRouter.delete("/delete/:id", authUser, authorizeRoles("admin", "super-admin"), deleteCategory);
// categoryRouter.delete("/delete-selected", authUser, authorizeRoles("admin", "super-admin"), deleteSelectedCategory);    
// categoryRouter.put("/update/:slug", fileuploder({createParentPath : true}), authUser, authorizeRoles("admin", "super-admin"), updateCategory);                      ///  --  api/category/update/mobile-phone


// public routes (पहले)
categoryRouter.get("/", read);
categoryRouter.get("/slug/:slug", readbySlug);
categoryRouter.get("/:id", getById);

// इसके बाद के सारे routes protected
categoryRouter.use(authUser, authorizeRoles("admin", "super-admin"));

categoryRouter.post("/create", fileuploder({ createParentPath: true }), create);
categoryRouter.post("/bulk-create", fileuploder({ createParentPath: true }), bulkCreateCategory);
categoryRouter.patch("/status-update/:id", statusUpdate);
categoryRouter.delete("/delete/:id", deleteCategory);
categoryRouter.delete("/delete-selected", deleteSelectedCategory);
categoryRouter.put("/update/:slug", fileuploder({ createParentPath: true }), updateCategory);

module.exports = categoryRouter;