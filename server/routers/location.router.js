const locationRouter = require("express").Router();
const { searchLocations, reverseGeocode } = require("../controllers/location.controller");

locationRouter.get("/search", searchLocations);
locationRouter.get("/reverse-geocode", reverseGeocode);

module.exports = locationRouter;