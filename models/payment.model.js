const joi = require("joi");
const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema(
  {
    contract_id: {
      type: mongoose.Types.ObjectId,
      ref: "contract",
      required: true,
    },
    payment: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: {
      updatedAt: false,
    },
  }
);

const Payment = mongoose.model("payment", PaymentSchema);

const PaymentValidator = joi.object({
  contract_id: joi.string().required(),
  payment: joi.number().min(1).required(),
});

module.exports = {Payment, PaymentValidator};
