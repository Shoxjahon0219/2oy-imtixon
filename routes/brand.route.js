const { Router } = require("express");
const {
  Getbrands,
  Postbrand,
  Patchbrand,
  Deletebrand,
} = require("../controllers/brand.controller");
const IsValid = require("../middlewares/validate.middleware");
const { BrandValidator } = require("../models/brand.model");

const BrandRouter = Router();

BrandRouter.get("/", Getbrands);
BrandRouter.post("/", IsValid(BrandValidator), Postbrand);
BrandRouter.patch("/:id", IsValid(BrandValidator), Patchbrand);
BrandRouter.delete("/:id", Deletebrand);

module.exports = BrandRouter;
