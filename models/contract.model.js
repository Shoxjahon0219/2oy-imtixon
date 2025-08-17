const joi = require("joi");
const mongoose = require("mongoose");

const ContractSchema = new mongoose.Schema(
  {
    customer_id: {
      type: mongoose.Types.ObjectId,
      ref: "customer",
      required: true,
    },
    total_price: {
      type: Number,
    },
    remaining_amount: {
      type: Number,
    },
    order_status: {
      type: String,
      enum: ["pending_payment", "cancelled", "closed"],
      default: "pending_payment",
    },
    first_payment: {
      type: Number,
      required: true,
    },
    product_id: {
      type: mongoose.Types.ObjectId,
      ref: "product",
      required: true,
    },
    percent_month_id: {
      type: mongoose.Types.ObjectId,
      ref: "percent_month",
      required: true,
    },
  },
  {
    timestamps: {
      updatedAt: false,
    },
  }
);

const Contract = mongoose.model("contract", ContractSchema);

const ContractValidator = joi.object({
  customer_id: joi.string().required(),
  total_price: joi.number().min(1).required(),
  remaining_amount: joi.number().forbidden(),
  order_status: joi
    .string()
    .validate("pending_payment", "cancelled", "closed")
    .forbidden(),
  first_payment: joi.number().min(1).required(),
  product_id: joi.string().required(),
  percent_month_id: joi.string().required(),
});

module.exports = { Contract, ContractValidator };
