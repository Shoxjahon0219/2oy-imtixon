const { Router } = require("express");
const {
  Getcontracts,
  Postcontract,
  Patchcontract,
  Deletecontract,
} = require("../controllers/contract.controller");
const IsValid = require("../middlewares/validate.middleware");
const { ContractValidator } = require("../models/contract.model");

const ContractRouter = Router();

ContractRouter.get("/", Getcontracts);
ContractRouter.post("/", IsValid(ContractValidator), Postcontract);
ContractRouter.patch("/:id", IsValid(ContractValidator), Patchcontract);
ContractRouter.delete("/:id", Deletecontract);

module.exports = ContractRouter;
