const { Contract } = require("../models/contract.model");
const { Percent_month } = require("../models/percent_month.model");
const { Product } = require("../models/product.model");

const Getcontracts = async (req, res) => {
  const data = await Contract.find()
    .populate("customer_id", "name phone_number")
    .populate("product_id", "name price color")
    .populate("percent_month_id");
  res.json(data);
};

const Postcontract = async (req, res) => {
  const { customer_id, product_id, percent_month_id, first_payment } = req.body;

  try {
    const prod = await Product.findById(product_id);
    if (!prod) return res.status(400).json({ message: "Product not found" });

    const percent_month = await Percent_month.findById(percent_month_id);
    if (!percent_month)
      return res.status(400).json({ message: "Rate not found" });

    if (first_payment < (prod.price / 100) * process.env.MIN_PERCENT)
      return res.status(400).json({
        message: `the first payment must be at least ${
          process.env.MIN_PERCENT
        }% of the total price: ${(prod.price / 100) * process.env.MIN_PERCENT}`,
      });

    const next_payment = new Date();
    next_payment.setMonth(next_payment.getMonth() + 1);

    const prodpricegg = prod.price - first_payment;
    const total_price =
      prodpricegg + (prodpricegg * percent_month.percent) / 100;

    const newContract = new Contract({
      customer_id,
      product_id,
      percent_month_id,
      first_payment,
      total_price,
      remaining_amount: total_price,
      next_payment,
    });
    await newContract.save();
    res.status(201).send(newContract);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchcontract = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedContract = await Contract.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedContract);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deletecontract = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedContract = await Contract.findByIdAndDelete(id);

    res.json(updatedContract);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { Getcontracts, Postcontract, Patchcontract, Deletecontract };
