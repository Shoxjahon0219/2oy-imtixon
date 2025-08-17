const joi = require("joi");
const mongoose = require("mongoose");

const percent_monthSchema = new mongoose.Schema({
  percent: {
    type: Number,
    required: true,
  },
  month: {
    type: Number,
    required: true,
    unique: true,
  },
});

const Percent_month = mongoose.model("percent_month", percent_monthSchema);

const Percent_monthValidator = joi.object({
  percent: joi.number().min(0).required(),
  payment: joi.number().min(1).required(),
});

module.exports = { Percent_month, Percent_monthValidator };
