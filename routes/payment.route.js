const { Router } = require("express");
const {
  Getpayments,
  Postpayment,
  Patchpayment,
  Deletepayment,
} = require("../controllers/payment.controller");
const IsValid = require("../middlewares/validate.middleware");
const { PaymentValidator } = require("../models/payment.model");

const PaymentRouter = Router();

PaymentRouter.get("/", Getpayments);
PaymentRouter.post("/", IsValid(PaymentValidator), Postpayment);
PaymentRouter.patch("/:id",IsValid(PaymentValidator), Patchpayment);
PaymentRouter.delete("/:id", Deletepayment);

module.exports = PaymentRouter;