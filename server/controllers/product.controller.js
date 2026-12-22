const productModel = require("../models/product.model");
const colorModel = require("../models/color.model");
const brandModel = require("../models/brand.model");
const categoryModel = require("../models/category.model");

const { parse } = require("csv-parse/sync");
const AdmZip = require("adm-zip");


const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

// const fs = require("fs");
const { uniqeImageName } = require("../utils/helper");
const { sendSuccess, sendCreated, sendUpdated, sendNoContent, sendBadRequest, sendUnauthorized, sendForbidden, sendNotFound, sendConflict, sendValidationError, sendServerError, } = require("../utils/response");


const create = async (req, res) => {
  try {
    const { name, slug, shortDescription, longDescription, originalPrice, discountPercentage, finalPrice, brandId, categoryIds, colorIds, top_Selling, status } = req.body;
    const thumbnail = req.files?.thumbnail;
    const images = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

    if (!thumbnail || !req.files?.thumbnail) return sendBadRequest(res, "Product thumbnail is required");
    if (!req.files?.images) return sendBadRequest(res, "Product images are required");

    if (!name || !slug || !shortDescription || !longDescription || !originalPrice || !discountPercentage || !finalPrice || !brandId || !categoryIds || !colorIds || !top_Selling || !status) {
      return sendBadRequest(res, "Bad request");
    }

    const product = await productModel.findOne({ name });
    if (product) return sendConflict(res, "Product already exists");

    if (thumbnail) {
      const thumbnailName = uniqeImageName(thumbnail.name);
      await thumbnail.mv(`${process.cwd()}/public/product/${thumbnailName}`, async (err) => {
        if (err) return sendServerError(res, "Image upload failed");
        await productModel.updateOne({ name }, { $set: { thumbnail: thumbnailName } });
      });
    }

    if (images) {
      for (const image of images) {
        const imageName = uniqeImageName(image.name);
        await image.mv(`${process.cwd()}/public/product/${imageName}`, async (err) => {
          if (err) return sendServerError(res, "Image upload failed");
          await productModel.updateOne({ name }, { $push: { images: imageName } });
        });
      }
    }

    await productModel.create({ name, slug, shortDescription, longDescription, originalPrice, discountPercentage, finalPrice, brandId: JSON.parse(brandId), categoryIds: JSON.parse(categoryIds), colorIds: JSON.parse(colorIds), top_Selling, status });
    return sendCreated(res, "Product created successfully");

  }
  catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

const read = async (req, res) => {
  try {
    const query = req.query;
    const limit = query.limit === "all" ? 0 : parseInt(query.limit) || 10;
    const page = query.page ? parseInt(query.page) : 1;
    const skip = parseInt((page - 1) * limit);

    const filter = {};

    // Product Search
    if (query.search) {
      filter.name = {
        $regex: query.search,                   // name: {$regex : search, $option: "i"}
        $options: "i"
      };
    }

    if (query.status) {
      filter.status = query.status === "true";
    }
    if (query.top_Selling) {
      filter.top_Selling = query.top_Selling === "true";
    }
    if (query.slug) {
      filter.slug = query.slug;
    }
    if (query.id) {
      filter._id = query.id;
    }

    // filter for price and discount
    if (query.min_price || query.max_price) {
      filter.finalPrice = {};
      if (query.min_price) filter.finalPrice.$gte = Number(query.min_price);
      if (query.max_price) filter.finalPrice.$lte = Number(query.max_price);

    }

    if (query.min_discount || query.max_discount) {
      filter.discountPercentage = {};
      if (query.min_discount) filter.discountPercentage.$gte = Number(query.min_discount);
      if (query.max_discount) filter.discountPercentage.$lte = Number(query.max_discount);
    }

    if (query.color) {
      const color = await colorModel.findOne({ slug: query.color });
      if (color) filter.colorIds = color._id;
    }
    if (query.category) {
      const category = await categoryModel.findOne({ slug: query.category});
      if (category) filter.categoryIds = category._id;
    }
    if (query.brand) {
      const brand = await brandModel.findOne({ slug: query.brand });
      if (brand) filter.brandId = brand._id;
    }

    const product = await productModel.find(filter).skip(skip).limit(limit).populate([
      { path: "brandId", select: "_id name slug colorCode" },
      { path: "categoryIds", select: "_id name slug" },
      { path: "colorIds", select: "_id name slug colorCode" },
    ]).lean();

    const productCount = await productModel.countDocuments(filter);
    if (!product) {
      return sendNotFound(res, "Product not found");
    }
    return sendSuccess(res, "Product fetched successfully", product, {
      total: productCount,
      limit,
      page,
      totalPages: Math.ceil(productCount / limit),
      ProductImgBaseUrl: `${process.env.BASE_URL}/product/`,
    });
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

const readbySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const product = await productModel.findOne({ slug }).populate([
      { path: "brandId", select: "_id name slug colorCode" },
      { path: "categoryIds", select: "_id name slug" },
      { path: "colorIds", select: "_id name slug colorCode" },
    ]);
    if (!product) {
      return sendNotFound(res, "Product not found");
    }
    return sendSuccess(res, "Product fetched successfully", product, {
      ProductImgBaseUrl: `${process.env.BASE_URL}/product/`,
    });
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productModel.findById(id).populate(["brandId", "categoryIds", "colorIds"]);

    if (!product) {
      return sendNotFound(res, "Product not found");
    }
    return sendSuccess(res, "Product fetched successfully by Id", product, {
      ProductImgBaseUrl: `${process.env.BASE_URL}/product/`,
    });
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productModel.findById(id);
    if (!product) {
      return sendNotFound(res, "Product not found");
    }
    await productModel.findByIdAndDelete(id);
    return sendNoContent(res, "Product deleted");
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const statusUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const { field } = req.body;
    const product = await productModel.findById(id);
    const fileds = ["status", "top_Selling"];

    if (!fileds.includes(field)) sendBadRequest(res, "Product status field not found");
    if (!product) sendNotFound(res, "Product not found");

    await productModel.findByIdAndUpdate(
      id,
      {
        [field]: !product[field]
      }
    );

    return sendUpdated(res, "Product status updated successfully");

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const updateProduct = async (req, res) => {
  try {

    const { name, slug, shortDescription, longDescription, originalPrice, discountPercentage, finalPrice, brandId, categoryIds, colorIds, top_Selling, status } = req.body;
    const id = req.params.id;
    const thumbnail = req.files?.thumbnail;

    const images = req.files?.images ? (Array.isArray(req.files.images) ? req.files.images : [req.files.images]) : [];

    const product = await productModel.findById(id);
    if (!product) return sendNotFound(res, "product not found")

    const object = {}

    if (req.body.name) {
      object.name = req.body.name;
      object.slug = req.body.slug;
      object.shortDescription = req.body.shortDescription;
      object.longDescription = req.body.longDescription;
      object.originalPrice = req.body.originalPrice;
      object.discountPercentage = req.body.discountPercentage;
      object.finalPrice = req.body.finalPrice;
      object.brandId = JSON.parse(req.body.brandId);
      object.categoryIds = JSON.parse(req.body.categoryIds);
      object.colorIds = JSON.parse(req.body.colorIds);
      object.top_Selling = req.body.top_Selling;
      object.status = req.body.status;
    }


    // old thumnail delete
    // await fs.promises.unlink(`${process.cwd()}/public/product/${product.thumbnail}`);

    if (thumbnail) {
      const thumbnailName = uniqeImageName(thumbnail.name);
      await thumbnail.mv(`${process.cwd()}/public/product/${thumbnailName}`, async (err) => {
        if (err) return sendServerError(res, "Image upload failed");
        await productModel.updateOne({ _id: product._id }, { $set: { thumbnail: thumbnailName } });
      });
    }

    if (images) {
      for (const image of images) {
        const imageName = uniqeImageName(image.name);
        await image.mv(`${process.cwd()}/public/product/${imageName}`, async (err) => {
          if (err) return sendServerError(res, "Image upload failed");
          await productModel.updateOne({ _id: product._id }, { $push: { images: imageName } });
        });
      }
    }


    await productModel.updateOne({ _id: product._id }, { $set: object })
    return sendSuccess(res, "product update successfully")

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);

  }

}

const deleteImage = async (req, res) => {
  try {

    const { imagename } = req.body;
    const { id } = req.params;

    if (!imagename) return sendBadRequest(res, "image name not found");
    const product = await productModel.findById(id);
    if (!product.images.includes(imagename)) return sendNotFound(res, "image not found");

    await productModel.updateOne({ _id: product.id }, { $pull: { images: imagename } });
    await fs.unlink(path.join(process.cwd(), "public", "product", path.basename(imagename))).catch(() => { });
    return sendSuccess(res, "image deleted successfully", { images: product.images });

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const bulkCreateProduct = async (req, res) => {
  const savedImagePaths = [];
  try {
    const csvFile = req.files?.csvFile;
    const zipFile = req.files?.zipFile;


    if (!csvFile || !zipFile) {
      return sendBadRequest(
        res,
        "CSV file and ZIP file are required"
      );
    }

    if (path.extname(csvFile.name).toLowerCase() !== ".csv") {
      return sendBadRequest(res, "Please upload a valid CSV file");
    }

    if (path.extname(zipFile.name).toLowerCase() !== ".zip") {
      return sendBadRequest(res, "Please upload a valid ZIP file");
    }

    const products = parse(csvFile.data.toString("utf8"), {
      columns: true,
      skip_empty_lines: true,
      trim: true,
      bom: true,
    });

    if (!products.length) {
      return sendBadRequest(res, "CSV file is empty");
    }

    const zip = new AdmZip(zipFile.data);
    const entries = zip.getEntries();
    const zipImages = new Map();

    for (const entry of entries) {
      if (entry.isDirectory) continue;
      const imageName = path.posix.basename(entry.entryName.replace(/\\/g, "/"));

      if (zipImages.has(imageName)) {
        return sendBadRequest(res, `Duplicate image filename in ZIP: ${imageName}`);
      }
      zipImages.set(imageName, entry);
    }

    const validatedproducts = products.map((product, index) => {
      const name = product.name?.trim();
      const slug = product.slug?.trim();
      const thumbnail = product.thumbnail?.trim();

      if (!name || !slug || !thumbnail) {
        throw new Error(
          `CSV row ${index + 2}: name, slug and image are required`
        );
      }

      const imageEntry = zipImages.get(thumbnail);

      if (!imageEntry) {
        throw new Error(`Image not found in ZIP: ${image}`);
      }

      return { name, slug, thumbnail, imageEntry };
    });
    const slugs = validatedproducts.map((product) => product.slug);

    if (new Set(slugs).size !== slugs.length) {
      return sendBadRequest(res, "Duplicate slugs found in CSV");
    }

    const existingproducts = await productModel
      .find({ slug: { $in: slugs } })
      .select("slug");

    if (existingproducts.length) {
      return sendConflict(
        res,
        `These slugs already exist: ${existingproducts
          .map((product) => product.slug)
          .join(", ")}`
      );
    }

    const uploadPath = path.join(process.cwd(), "public", "brand");
    await fs.mkdir(uploadPath, { recursive: true });

    const productsToInsert = [];

    for (const product of validatedproducts) {
      const extension = path
        .extname(product.thumbnail)
        .toLowerCase();

      if (![".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(extension)) {
        throw new Error(
          `Unsupported image format: ${product.thumbnail}`
        );
      }

      const imageBuffer = product.imageEntry.getData();

      if (!imageBuffer.length) {
        throw new Error(`Image is empty: ${product.thumbnail}`);
      }

      const imageName = `${crypto.randomUUID()}${extension}`;
      const imagePath = path.join(uploadPath, imageName);

      await fs.writeFile(imagePath, imageBuffer, { flag: "wx" });
      savedImagePaths.push(imagePath);

      productsToInsert.push({
        name: product.name,
        slug: product.slug,
        thumbnail: imageName,
      });
    }

    const result = await productModel.insertMany(
      productsToInsert,
      { ordered: true }
    );

    return sendSuccess(res, "brands imported successfully", {
      importedCount: result.length,
      products: result,
    });
  } catch (error) {
    await Promise.all(
      savedImagePaths.map((imagePath) =>
        fs.unlink(imagePath).catch(() => { })
      )
    );

    if (error.code === 11000) {
      return sendConflict(res, "product slug already exists");
    }

    if (
      error.message?.startsWith("CSV row") ||
      error.message?.startsWith("Thumbnail not found") ||
      error.message?.startsWith("Unsupported image") ||
      error.message?.startsWith("Thumbnail is empty")
    ) {
      return sendBadRequest(res, error.message);
    }

    if (error.code === "LIMIT_FILE_SIZE") {
      return sendBadRequest(res, "File size must not exceed 20 MB");
    }

    return sendServerError(
      res,
      "Internal Server Error",
      error.message
    );
  }
};

const deleteSelectedProduct = async (req, res) => {
  try {
    let { selectedIds } = req.body;
    if (!Array.isArray(selectedIds) || selectedIds.length === 0) return sendBadRequest(res, "Please select at least one product");

    const deleteSelectedProduct = await productModel.deleteMany({ _id: { $in: selectedIds } });
    return sendNoContent(res, `${deleteSelectedProduct.deletedCount} Product(s) deleted successfully`);

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};


module.exports = { create, read, getById, statusUpdate, deleteProduct, readbySlug, updateProduct, deleteImage, bulkCreateProduct, deleteSelectedProduct }