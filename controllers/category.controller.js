const {Category} = require("../models/category.model.js");

const Getcategories = async (req, res) => {
  const data = await Category.find();
  res.json(data);
};

const Postcategory = async (req, res) => {
  const data = req.body;

  try {
    const newCategory = new Category(data);
    await newCategory.save();
    res.status(201).send(newCategory);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchcategory = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedCategory = await Category.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedCategory);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deletecategory = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedCategory = await Category.findByIdAndDelete(id);

    res.json(updatedCategory);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { Getcategories, Postcategory, Patchcategory, Deletecategory };
