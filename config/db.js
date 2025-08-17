const mongoose = require("mongoose");

const ConnectDb = () => {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("Connected to DB"))
    .catch((e) => console.log(e));
};

module.exports = ConnectDb;
