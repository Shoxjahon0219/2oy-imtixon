const { Product } = require("../models/product.model");

const Getproducts = async (req, res) => {
  let { page = 1, take = 3, price, color } = req.query;
  let skip = (+page - 1) * take;
  let filter = {};
  if (price) filter.price = +price;
  if (color) filter.count = count;

  try {
    let prods = await Product.find(filter)
      .skip(skip)
      .limit(take)
      .populate("brand_id", "name")
      .populate("category_id", "name");
    res.json(prods);
  } catch (e) {
    res.json({ message: e.message });
  }
};

const GetById = async (req, res) => {
  try {
    const { id } = req.params;
    const prod = await Product.findById(id)
      .populate("brand_id", "name -_id")
      .populate("category_id", "name -_id");

    res.json(prod);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Postproduct = async (req, res) => {
  const data = req.body;

  try {
    const newProduct = new Product(data);
    await newProduct.save();
    res.status(201).send(newProduct);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchproduct = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedProduct);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deleteproduct = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedProduct = await Product.findByIdAndDelete(id);

    res.json(updatedProduct);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = {
  Getproducts,
  Postproduct,
  Patchproduct,
  Deleteproduct,
  GetById,
};
