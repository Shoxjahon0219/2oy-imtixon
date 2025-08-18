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
    next_payment: {
      type: Date,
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
  product_id: joi.string().required(),
  percent_month_id: joi.string().required(),
  first_payment: joi.number().min(1).required(),
  total_price: joi.forbidden(),
  remaining_amount: joi.forbidden(),
  order_status: joi.forbidden(),
  next_payment: joi.forbidden(),
});

module.exports = { Contract, ContractValidator };
