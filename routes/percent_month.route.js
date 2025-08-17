const { Router } = require("express");
const {
  Getpercent_months,
  Postpercent_month,
  Patchpercent_month,
  Deletepercent_month,
} = require("../controllers/percent_month.controller");
const IsValid = require("../middlewares/validate.middleware");
const { Percent_monthValidator } = require("../models/percent_month.model");

const percent_monthRouter = Router();

percent_monthRouter.get("/", Getpercent_months);
percent_monthRouter.post(
  "/",
  IsValid(Percent_monthValidator),
  Postpercent_month
);
percent_monthRouter.patch(
  "/:id",
  IsValid(Percent_monthValidator),
  Patchpercent_month
);
percent_monthRouter.delete("/:id", Deletepercent_month);

module.exports = percent_monthRouter;
