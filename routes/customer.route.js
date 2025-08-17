const { Router } = require("express");
const {
  Getcustomers,
  Postcustomer,
  Patchcustomer,
  Deletecustomer,
} = require("../controllers/customer.controller");
const IsValid = require("../middlewares/validate.middleware");
const { CustomerValidator } = require("../models/customer.model");

const CustomerRouter = Router();

CustomerRouter.get("/", Getcustomers);
CustomerRouter.post("/", IsValid(CustomerValidator), Postcustomer);
CustomerRouter.patch("/:id", IsValid(CustomerValidator), Patchcustomer);
CustomerRouter.delete("/:id", Deletecustomer);

module.exports = CustomerRouter;
