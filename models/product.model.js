const mongoose = require("mongoose");
const joi = require("joi");

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  brand_id: {
    type: mongoose.Types.ObjectId,
    ref: "brand",
    required: true,
  },
  category_id: {
    type: mongoose.Types.ObjectId,
    ref: "category",
    required: true,
  },
  color: {
    type: String,
    enum: ["black", "white", "gray", "blue", "red"],
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
});

const Product = mongoose.model("product", ProductSchema);

const productValidator = joi.object({
  name: joi.string().min(3).required(),
  price: joi.number().min(1).required(),
  brand_id: joi.string().required(),
  category_id: joi.string().required(),
  color: joi.valid("black", "white", "gray", "blue", "red").required(),
  image: joi.string().min(4).required(),
});

module.exports = { Product, productValidator };
