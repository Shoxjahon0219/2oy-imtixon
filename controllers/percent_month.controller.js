const { Percent_month } = require("../models/percent_month.model");

const Getpercent_months = async (req, res) => {
  const data = await Percent_month.find();
  res.json(data);
};

const Postpercent_month = async (req, res) => {
  const data = req.body;

  try {
    const newPercent_month = new Percent_month(data);
    await newPercent_month.save();
    res.status(201).send(newPercent_month);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchpercent_month = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedPercent_month = await Percent_month.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
      }
    );

    res.json(updatedPercent_month);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deletepercent_month = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedPercent_month = await Percent_month.findByIdAndDelete(id);

    res.json(updatedPercent_month);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = {
  Getpercent_months,
  Postpercent_month,
  Patchpercent_month,
  Deletepercent_month,
};
