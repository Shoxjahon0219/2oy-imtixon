const express = require("express");
require("dotenv").config();

const ConnectDb = require("./config/db");

const ProductsRouter = require("./routes/product.route");
const ContractRouter = require("./routes/contract.route");
const CategoryRouter = require("./routes/category.route");
const CustomerRouter = require("./routes/customer.route");
const BrandRouter = require("./routes/brand.route");
const PaymentRouter = require("./routes/payment.route");
const percent_monthRouter = require("./routes/percent_month.route");
const { gg, gg2 } = require("./utils/aqqill");

const app = express();
ConnectDb();

app.use(express.json());
app.use("/products", ProductsRouter);
app.use("/contracts", ContractRouter);
app.use("/categories", CategoryRouter);
app.use("/customers", CustomerRouter);
app.use("/brands", BrandRouter);
app.use("/payments", PaymentRouter);
app.use("/percent_months", percent_monthRouter);

app.get("/aqqilliy-sorov", gg);
app.get("/aqqilliy-sorov2", gg2);

app.listen(process.env.PORT, () =>
  console.log("Server started on port", process.env.PORT)
);
