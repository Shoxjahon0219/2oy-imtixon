const joi = require("joi");
const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  phone_number: {
    type: String,
    required: true,
  },
  passport_series_letters: {
    type: String,
    required: true,
  },
  passport_series_nums: {
    type: Number,
    required: true,
  },
});

const Customer = mongoose.model("customer", CustomerSchema);

const CustomerValidator = joi.object({
  name: joi.string().min(3).required(),
  phone_number: joi.string().min(6).required(),
  passport_series_letters: joi.string().min(2).max(2).required(),
  passport_series_nums: joi.number().min(7).required(),
});

module.exports = {Customer, CustomerValidator};
