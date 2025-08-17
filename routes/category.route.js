const { Router } = require("express");
const {
  Getcategories,
  Postcategory,
  Patchcategory,
  Deletecategory,
} = require("../controllers/category.controller");
const IsValid = require("../middlewares/validate.middleware");
const { CategoryValidator } = require("../models/category.model");

const CategoryRouter = Router();

CategoryRouter.get("/", Getcategories);
CategoryRouter.post("/",IsValid(CategoryValidator), Postcategory);
CategoryRouter.patch("/:id", IsValid(CategoryValidator), Patchcategory);
CategoryRouter.delete("/:id", Deletecategory);

module.exports = CategoryRouter;
