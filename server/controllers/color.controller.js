const colorModel = require("../models/color.model");
const ProductModel = require("../models/product.model");
const { uniqeImageName } = require("../utils/helper");
const { sendSuccess,sendCreated,sendUpdated,sendNoContent,sendBadRequest,sendUnauthorized,sendForbidden,sendNotFound,sendConflict,sendValidationError,sendServerError, } = require("../utils/response");
require("dotenv").config();

const create = async (req, res) => {
  try {
    const { name, slug, colorCode, status, productIds } = req.body;
    const color = await colorModel.findOne({colorCode});
    if (color) {
      return sendConflict(res, "Color already exists");
    }
    await colorModel.create({name, slug, colorCode, status, productIds: JSON.parse(productIds)});
    return sendCreated(res, "Color created successfully");                      
  } 
  catch (error) {
    console.error("Create Color Error:", error);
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
    if(query.product_id){
      const product = await ProductModel.findOne({slug: query.product_id});
      filter.productIds = product._id;
    }
     
    const limit = query.limit === "all" ? 0 : parseInt(query.limit) || 10;
    const page = query.page ? parseInt(query.page) : 1;
    const skip = parseInt((page - 1) * limit);

    const color = await colorModel.find(filter).skip(skip).limit(limit).populate("productIds", "_id name slug thumbnail");
    const colorCount = await colorModel.countDocuments(filter);
    if(!color){
      return sendNotFound(res, "Color not found");
    }
    return sendSuccess(res, "Color fetched successfully", color, {
      total: colorCount,
      limit,
      page,
      totalPage : Math.ceil(colorCount / limit),
      ColorImgBaseUrl: `${process.env.BASE_URL}/color/`,
    });
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
};

const readbySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const color = await colorModel.findOne({slug});
    if(!color){
      return sendNotFound(res, "Color not found");
    }
    return sendSuccess(res, "Color fetched successfully", color);
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const color = await colorModel.findById(id);
     
    if(!color){
      return sendNotFound(res, "Color not found");
    }
    return sendSuccess(res, "Color fetched successfully by Id", color);
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const deleteColor = async (req, res) => {
  try {
    const { id } = req.params;
    const color = await colorModel.findById(id);
    if(!color){
      return sendNotFound(res, "Color not found");
    }
    await colorModel.findByIdAndDelete(id);
    return sendNoContent(res, "Color deleted");
  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const statusUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const { field } = req.body;
    const color = await colorModel.findById(id);
    const fileds = ["status"];

    if(!fileds.includes(field)) sendBadRequest(res, "Color status field not found");
    if(!color) sendNotFound(res, "Color not found");

    await colorModel.findByIdAndUpdate(
      id,
      {
        [field]: !color[field]  
      } 
    );

    return sendUpdated(res, "Color status updated successfully");
    
  }catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
}

const updateColor = async (req, res) => {
  try {
     
    const { name, slug, colorCode, status, productIds } = req.body;
    

    const color = await colorModel.findOne({ name });        // old color saved in DB """"color.image"""" is old image name
    if (!color) return sendNotFound(res, "color not found")

    const object = {}

    if (req.body.name) {
      object.name = req.body.name;
      object.slug = req.body.slug;
      object.colorCode = req.body.colorCode;
      object.status = req.body.status;
      object.productIds = JSON.parse(req.body.productIds);
    }


    await colorModel.updateOne({ _id: color._id },{ $set: object })
    return sendSuccess(res, "color update successfully")

  } catch (error) {
    return sendServerError(res, "Internal Server Error", error.message);
  }
     
}



module.exports = {create, read, getById, statusUpdate, deleteColor, readbySlug, updateColor}