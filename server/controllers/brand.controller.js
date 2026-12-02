const brandModel = require("../models/brand.model");
const CategoryModel = require("../models/category.model");
const { uniqeImageName } = require("../utils/helper");
const { parse } = require("csv-parse/sync");
const AdmZip = require("adm-zip");


const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const { sendSuccess,sendCreated,sendUpdated,sendNoContent,sendBadRequest,sendUnauthorized,sendForbidden,sendNotFound,sendConflict,sendValidationError,sendServerError, } = require("../utils/response");
require("dotenv").config();

const create = async (req, res) => {
  try {
    
    const { name, slug, categoryIds } = req.body;
    const image = req.files.image;
  
    if(!name || !slug || !image || !categoryIds){
      return sendBadRequest(res, "Bad request");
    }
    
    const brand = await brandModel.findOne({name});
    if(brand){
      return sendConflict(res, "Brand already exists");
    }
    const imageName = uniqeImageName(image.name);

    await image.mv(`${process.cwd()}/public/brand/${imageName}`, async (err) => {        //   process.cwd() = current working directory   ||   ./
      if (err) sendServerError(res, "Image upload failed");
      await brandModel.create({name, slug, image: imageName, categoryIds: JSON.parse(categoryIds)});
      return sendCreated(res, "Brand created successfully");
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
    // category_slug filter
    if (query.category_slug) {
      const category = await CategoryModel.findOne({slug: query.category_slug});
      if(category) filter.categoryIds = category._id;
    }
    
    const limit = query.limit === "all" ? 0 : parseInt(query.limit) || 10;
    const page = query.page ? parseInt(query.page) : 1;
    const skip = parseInt((page - 1) * limit);
    

    const brand = await brandModel.find(filter).skip(skip).limit(limit).populate("categoryIds", "_id name slug image");;
    const brandCount = await brandModel.countDocuments(filter);
    if(!brand){
      return sendNotFound(res, "Brand not found");
    }
    return sendSuccess(res, "Brand fetched successfully", brand, {
      total: brandCount,
      limit,
      page,
      totalPage : Math.ceil(brandCount / limit),
      BrandImgBaseUrl: `${process.env.BASE_URL}/brand/`,
    });
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

const readbySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const brand = await brandModel.findOne({slug});
    if(!brand){
      return sendNotFound(res, "Brand not found");
    }
    return sendSuccess(res, "Brand fetched successfully", brand);
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const brand = await brandModel.findById(id);
     
    if(!brand){
      return sendNotFound(res, "Brand not found");
    }
    return sendSuccess(res, "Brand fetched successfully by Id", brand);
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const brand = await brandModel.findById(id);
    if(!brand){
      return sendNotFound(res, "Brand not found");
    }
    await brandModel.findByIdAndDelete(id);
    return sendNoContent(res, "Brand deleted");
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}



const deleteSelectedBrand = async (req, res) => {
  try {
    let { selectedIds } = req.body;
    if (!Array.isArray(selectedIds) || selectedIds.length === 0) return sendBadRequest(res, "Please select at least one brand");
 
    const deleteSelectedbrand = await brandModel.deleteMany({ _id: { $in: selectedIds } });
    return sendNoContent(res, `${deleteSelectedbrand.deletedCount} brand(s) deleted successfully`);
     
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};




const statusUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const { field } = req.body;
    const brand = await brandModel.findById(id);
    const fileds = ["status", "is_home", "is_top", "is_popular"];

    if(!fileds.includes(field)) sendBadRequest(res, "Brand status field not found");
    if(!brand) sendNotFound(res, "Brand not found");

    await brandModel.findByIdAndUpdate(
      id,
      {
        [field]: !brand[field]  
      } 
    );

    return sendUpdated(res, "Category status updated successfully");
    
  }catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const updateBrand = async (req, res) => {
  try {
     
    const slug = req.params.slug;   // old
    const image = req.files?.image; // new Image
    const categoryIds = JSON.parse(req.body.categoryIds);


    const brand = await brandModel.findOne({ slug });        // old brand saved in DB """"brand.image"""" is old image name
    if (!brand) return sendNotFound(res, "brand not found")

    const object = {}

    if (req.body.name) {
      object.name = req.body.name;
      object.slug = req.body.slug;
      object.categoryIds = categoryIds;
    }

    if(image){
      const imageName = uniqeImageName(image.name);
      object.image = image ? imageName : brand.image;
      await image.mv(`${process.cwd()}/public/brand/${imageName}`)
    }

    await brandModel.updateOne({ _id: brand._id },{ $set: object })
    return sendSuccess(res, "brand update successfully")

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
     
}

 
const bulkCreateBrand = async (req, res) => {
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

    const brands = parse(csvFile.data.toString("utf8"), {
      columns: true,
      skip_empty_lines: true,
      trim: true,
      bom: true,
    });

    if (!brands.length) {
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

    const validatedbrands = brands.map((brand, index) => {
      const name = brand.name?.trim();
      const slug = brand.slug?.trim();
      const image = brand.image?.trim();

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
    const slugs = validatedbrands.map((brand) => brand.slug);

    if (new Set(slugs).size !== slugs.length) {
      return sendBadRequest(res, "Duplicate slugs found in CSV");
    }

    const existingbrands = await brandModel
      .find({ slug: { $in: slugs } })
      .select("slug");

    if (existingbrands.length) {
      return sendConflict(
        res,
        `These slugs already exist: ${existingbrands
          .map((brand) => brand.slug)
          .join(", ")}`
      );
    }

    const uploadPath = path.join(process.cwd(),"public","brand");
    await fs.mkdir(uploadPath, { recursive: true });

    const brandsToInsert = [];

    for (const brand of validatedbrands) {
      const extension = path
        .extname(brand.image)
        .toLowerCase();

      if (![".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(extension)) {
        throw new Error(
          `Unsupported image format: ${brand.image}`
        );
      }

      const imageBuffer = brand.imageEntry.getData();

      if (!imageBuffer.length) {
        throw new Error(`Image is empty: ${brand.image}`);
      }

      const imageName = `${crypto.randomUUID()}${extension}`;
      const imagePath = path.join(uploadPath, imageName);

      await fs.writeFile(imagePath, imageBuffer, { flag: "wx" });
      savedImagePaths.push(imagePath);

      brandsToInsert.push({
        name: brand.name,
        slug: brand.slug,
        image: imageName,
      });
    }

    const result = await brandModel.insertMany(
      brandsToInsert,
      { ordered: true }
    );

    return sendSuccess(res, "brands imported successfully", {
      importedCount: result.length,
      brands: result,
    });
  } catch (error) {
    await Promise.all(
      savedImagePaths.map((imagePath) =>
        fs.unlink(imagePath).catch(() => {})
      )
    );

    if (error.code === 11000) {
      return sendConflict(res, "brand slug already exists");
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



module.exports = {create, read, getById, statusUpdate, deleteBrand, readbySlug, updateBrand, bulkCreateBrand, deleteSelectedBrand}