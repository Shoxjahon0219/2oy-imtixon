const joi = require("joi");

const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
});

const Category = mongoose.model("category", CategorySchema);

const CategoryValidator = joi.object({
  name: joi.string().min(3).required(),
});


module.exports = {Category, CategoryValidator};
