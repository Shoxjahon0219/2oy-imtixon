const joi = require("joi");

const mongoose = require("mongoose");

const BrandSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
});

const Brand = mongoose.model("brand", BrandSchema);

const BrandValidator = joi.object({
  name: joi.string().min(3).required(),
});

module.exports = { Brand, BrandValidator };
