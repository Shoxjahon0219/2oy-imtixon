const { Contract } = require("../models/contract.model");
const { Payment } = require("../models/payment.model");

const Getpayments = async (req, res) => {
  const data = await Payment.find();
  res.json(data);
};

const Postpayment = async (req, res) => {
  const { contract_id, payment } = req.body;

  try {
    const contr = await Contract.findById(contract_id);
    if (!contr) return res.status(400).json({ message: "contract not found" });
    if (contr.order_status == "cancelled" || contr.order_status == "closed")
      return res
        .status(400)
        .json({ message: "the contract has already been paid or terminated" });

    contr.remaining_amount -= payment;
    if (contr.remaining_amount <= 0) {
      contr.remaining_amount = 0;
      contr.order_status = "closed";
    }

    await contr.save();

    const newPayment = new Payment({ contract_id, payment });
    await newPayment.save();
    res.status(201).send(newPayment);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchpayment = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedPayment = await Payment.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedPayment);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deletepayment = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedPayment = await Payment.findByIdAndDelete(id);

    res.json(updatedPayment);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { Getpayments, Postpayment, Patchpayment, Deletepayment };
