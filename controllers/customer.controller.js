const { Customer } = require("../models/customer.model");

const Getcustomers = async (req, res) => {
  let { name } = req.query;
  let filter = {};
  if (name) filter.name = name;

  const data = await Customer.find(filter);
  res.json(data);
};

const Postcustomer = async (req, res) => {
  const data = req.body;

  try {
    const newCustomer = new Customer(data);
    await newCustomer.save();
    res.status(201).send(newCustomer);  
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchcustomer = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedCustomer = await Customer.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedCustomer);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deletecustomer = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedCustomer = await Customer.findByIdAndDelete(id);

    res.json(updatedCustomer);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { Getcustomers, Postcustomer, Patchcustomer, Deletecustomer };
