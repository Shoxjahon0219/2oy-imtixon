const {Brand} = require("../models/brand.model");

const Getbrands = async (req, res) => {
  const data = await Brand.find();
  res.json(data);
};

const Postbrand = async (req, res) => {
  const data = req.body;

  try {
    const newBrand = new Brand(data);
    await newBrand.save();
    res.status(201).send(newBrand);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchbrand = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedBrand = await Brand.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedBrand);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deletebrand = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedBrand = await Brand.findByIdAndDelete(id);

    res.json(updatedBrand);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { Getbrands, Postbrand, Patchbrand, Deletebrand };
