const { Contract } = require("../models/contract.model");
const { Customer } = require("../models/customer.model");
const { Percent_month } = require("../models/percent_month.model");
const { Product } = require("../models/product.model");

const gg = async (req, res) => {
  try {
    const seg_data = new Date(process.env.TIME);

    const contracts = await Contract.find();

    const filtered = contracts.filter((c) => seg_data > c.next_payment);

    if (!filtered.length) {
      return res.send("Tolovi otib ketgan odam yoq");
    }

    let result = [];

    for (const contr of filtered) {
      const percent_months = await Percent_month.findById(
        contr.percent_month_id
      );
      const customer = await Customer.findById(contr.customer_id);
      const product = await Product.findById(contr.product_id);

      const price = contr.total_price / percent_months.month;
      const otb_kun = Math.floor(
        (seg_data - contr.next_payment) / (1000 * 60 * 60 * 24)
      );

      result.push(
        `${customer.name}, ${product.name}, ${contr._id}, ${price}, ${otb_kun} kun`
      );
    }

    res.send(result.join("\n"));
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const gg2 = async (req, res) => {
  try {
    const { start, end } = req.query;
    const data = await Contract.find();

    if (!start || !end){
        res.send("start eki end yoq")
    }

    const startDate = new Date(start);
    const endDate = new Date(end);
    let result = [];

    for (const contr of data) {
      if (contr.createdAt > startDate && contr.createdAt < endDate) {
        const prod = await Product.findById(contr.product_id).populate("brand_id", "name -_id");
        result.push(prod);
      }
    }
    res.json(result);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { gg, gg2 };
