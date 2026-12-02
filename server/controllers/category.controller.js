const categoryModel = require("../models/category.model");
const { uniqeImageName } = require("../utils/helper");
const { parse } = require("csv-parse/sync");
const AdmZip = require("adm-zip");


const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");


const { sendSuccess, sendCreated, sendUpdated, sendNoContent, sendBadRequest, sendUnauthorized, sendForbidden, sendNotFound, sendConflict, sendValidationError, sendServerError, } = require("../utils/response");
require("dotenv").config();

const create = async (req, res) => {
  try {

    const { name, slug } = req.body;
    const image = req.files.image;

    if (!name || !slug || !image) {
      return sendBadRequest(res, "Bad request");
    }

    const category = await categoryModel.findOne({ name });
    if (category) {
      return sendConflict(res, "Category already exists");
    }
    const imageName = uniqeImageName(image.name);

    image.mv(`${process.cwd()}/public/category/${imageName}`, async (err) => {        //   process.cwd() = current working directory   ||   ./
      if (err) sendServerError(res, "Image upload failed");
      await categoryModel.create({ name, slug, image: imageName });
      return sendCreated(res, "Category created successfully");
    });

  }
  catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

const read = async (req, res) => {
  try {
    const query = req.query;
    const filter = {};


    if (query.status) {
      filter.status = query.status === "true";
    }
    if(query.is_home) {
      filter.is_home = query.is_home === "true";
    }
    if(query.is_top) {
      filter.is_top = query.is_top === "true";
    }
    if(query.is_popular) {
      filter.is_popular = query.is_popular === "true";
    }
    if(query.slug) {
      filter.slug = query.slug;
    }
    if(query.id) {
      filter._id = query.id;
    }
    if(query.name) {
      filter.name = query.name;
    }
    
    const limit = query.limit === "all" ? 0 : parseInt(query.limit) || 10;
    const page = query.page ? parseInt(query.page) : 1;
    const skip =  (page - 1) * limit;


    const category = await categoryModel.find(filter).skip(skip).limit(limit);
    const cateCount = await categoryModel.countDocuments(filter);

    if (!category) {
      return sendNotFound(res, "Category not found");
    }
    return sendSuccess(res, "Category fetched successfully", category, {
      total: cateCount,
      limit,
      page,
      totalPage : Math.ceil(cateCount / limit),
      CategoryImgBaseUrl: `${process.env.BASE_URL}/category/`,
    });
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

const readbySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const category = await categoryModel.findOne({ slug });
    if (!category) {
      return sendNotFound(res, "Category not found");
    }
    return sendSuccess(res, "Category fetched successfully", category);
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await categoryModel.findById(id);

    if (!category) {
      return sendNotFound(res, "Category not found");
    }
    return sendSuccess(res, "Category fetched successfully by Id", category);
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await categoryModel.findById(id);
    if (!category) {
      return sendNotFound(res, "Category not found");
    }
    await categoryModel.findByIdAndDelete(id);
    return sendNoContent(res, "Category deleted");
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const statusUpdate = async (req, res) => {
  try {

    const { id } = req.params;
    const { field } = req.body;
    const category = await categoryModel.findById(id);
    const fileds = ["status", "is_home", "is_top", "is_popular"];

    if (!fileds.includes(field)) sendBadRequest(res, "Category status field not found");
    if (!category) sendNotFound(res, "Category not found");

    await categoryModel.findByIdAndUpdate(
      id,
      {
        [field]: !category[field]
      }
    );

    return sendUpdated(res, "Category status updated successfully");

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const updateCategory = async (req, res) => {
  try {

    const slug = req.params.slug;   // old
    const image = req.files?.image; // new Image

    const category = await categoryModel.findOne({ slug });        // old category saved in DB """"category.image"""" is old image name
    if (!category) return sendNotFound(res, "category not found")

    const object = {}

    if (req.body.name) {
      object.name = req.body.name;
      object.slug = req.body.slug;
    }

    if (image) {
      const imageName = uniqeImageName(image.name);
      object.image = image ? imageName : category.image;
      await image.mv(`${process.cwd()}/public/category/${imageName}`)
    }

    await categoryModel.updateOne({ _id: category._id }, { $set: object })
    return sendSuccess(res, "category update successfully")

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }

}


const bulkCreateCategory = async (req, res) => {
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

    const categories = parse(csvFile.data.toString("utf8"), {
      columns: true,
      skip_empty_lines: true,
      trim: true,
      bom: true,
    });


    

    if (!categories.length) {
      return sendBadRequest(res, "CSV file is empty");
    }

    const zip = new AdmZip(zipFile.data);
    const entries = zip.getEntries();

    const zipImages = new Map();

    for (const entry of entries) {
      if (entry.isDirectory) continue;

      const imageName = path.posix.basename(
        entry.entryName.replace(/\\/g, "/")
      );

      if (zipImages.has(imageName)) {
        return sendBadRequest(
          res,
          `Duplicate image filename in ZIP: ${imageName}`
        );
      }

      zipImages.set(imageName, entry);
    }

    const validatedCategories = categories.map((category, index) => {
      const name = category.name?.trim();
      const slug = category.slug?.trim();
      const image = category.image?.trim();

      if (!name || !slug || !image) {
        throw new Error(
          `CSV row ${index + 2}: name, slug and image are required`
        );
      }

      const imageEntry = zipImages.get(image);

      if (!imageEntry) {
        throw new Error(`Image not found in ZIP: ${image}`);
      }

      return { name, slug, image, imageEntry };
    });

    const slugs = validatedCategories.map(
      (category) => category.slug
    );

    if (new Set(slugs).size !== slugs.length) {
      return sendBadRequest(res, "Duplicate slugs found in CSV");
    }

    const existingCategories = await categoryModel
      .find({ slug: { $in: slugs } })
      .select("slug");

    if (existingCategories.length) {
      return sendConflict(
        res,
        `These slugs already exist: ${existingCategories
          .map((category) => category.slug)
          .join(", ")}`
      );
    }

    const uploadPath = path.join(
      process.cwd(),
      "public",
      "category"
    );

    await fs.mkdir(uploadPath, { recursive: true });

    const categoriesToInsert = [];

    for (const category of validatedCategories) {
      const extension = path
        .extname(category.image)
        .toLowerCase();

      if (![".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"].includes(extension)) {
        throw new Error(
          `Unsupported image format: ${category.image}`
        );
      }

      const imageBuffer = category.imageEntry.getData();

      if (!imageBuffer.length) {
        throw new Error(`Image is empty: ${category.image}`);
      }

      const imageName = `${crypto.randomUUID()}${extension}`;
      const imagePath = path.join(uploadPath, imageName);

      await fs.writeFile(imagePath, imageBuffer, { flag: "wx" });
      savedImagePaths.push(imagePath);

      categoriesToInsert.push({
        name: category.name,
        slug: category.slug,
        image: imageName,
      });
    }

    const result = await categoryModel.insertMany(
      categoriesToInsert,
      { ordered: true }
    );


    

    return sendSuccess(res, "Categories imported successfully", {
      importedCount: result.length,
      categories: result,
    });
  } catch (error) {
    await Promise.all(
      savedImagePaths.map((imagePath) =>
        fs.unlink(imagePath).catch(() => {})
      )
    );

    if (error.code === 11000) {
      return sendConflict(res, "Category slug already exists");
    }

    if (
      error.message?.startsWith("CSV row") ||
      error.message?.startsWith("Image not found") ||
      error.message?.startsWith("Unsupported image") ||
      error.message?.startsWith("Image is empty")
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


const deleteSelectedCategory = async (req, res) => {
  try {
    let { selectedIds } = req.body;
    if (!Array.isArray(selectedIds) || selectedIds.length === 0) return sendBadRequest(res, "Please select at least one brand");
 
    const deleteSelectedCategory = await categoryModel.deleteMany({ _id: { $in: selectedIds } });
    return sendNoContent(res, `${deleteSelectedCategory.deletedCount} Categorie(s) deleted successfully`);
     
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};


module.exports = { create, read, getById, statusUpdate, deleteCategory, readbySlug, updateCategory, bulkCreateCategory, deleteSelectedCategory }