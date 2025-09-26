import express from "express";
import {
  addStock,
  listStock,
  removeStock,
} from "../controllers/stockController.js";
import multer from "multer";

const stockRouter = express.Router();

//image storage engine

const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`);
  },
});

const upload = multer({ storage: storage });

stockRouter.post("/add", upload.single("image"), addStock);
stockRouter.get("/list", listStock);
stockRouter.post("/remove", removeStock);

export default stockRouter;
