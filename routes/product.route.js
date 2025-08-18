const multer = require("multer");
const path = require("path");
const { Router } = require("express");

const {
  Getproducts,
  Postproduct,
  Patchproduct,
  Deleteproduct,
  GetById,
} = require("../controllers/product.controller");
const IsValid = require("../middlewares/validate.middleware");
const { productValidator } = require("../models/product.model");

const ProductRouter = Router();

ProductRouter.get("/", Getproducts);
ProductRouter.post("/", IsValid(productValidator), Postproduct);
ProductRouter.patch("/:id", IsValid(productValidator), Patchproduct);
ProductRouter.delete("/:id", Deleteproduct);
ProductRouter.get("/:id", GetById);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    let ext = path.extname(file.originalname);
    if (ext == ".jpg" || ext == ".jpeg" || ext == ".png") {
      const fname = Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
      cb(null, fname);
    } else {
      cb(new Error("Fayl faqat rasm bo'lishi kerak!"));
    }
  },
});

const upload = multer({ storage: storage });

ProductRouter.post("/upload", upload.single("file"), (req, res) => {
  res.send(req.file.filename);
});

module.exports = ProductRouter;
