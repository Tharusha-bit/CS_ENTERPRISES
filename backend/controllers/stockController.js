import express from "express";
import fs from "fs";
import stockModel from "../models/stockModel.js";

//add stock item
const addStock = async (req, res) => {
  let image_filename = `${req.file.filename}`;

  const stock = new stockModel({
    name: req.body.name,
    spare: req.body.spare,
    code: req.body.code,
    price: req.body.price,
    category: req.body.category,
    mode: req.body.mode,
    speed: req.body.speed,
    copies: req.body.copies,
    type: req.body.type,
    image: image_filename,
  });

  try {
    await stock.save();
    res.json({ success: true, message: "Stock Added !" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error !" });
  }
};

//All stock items

const listStock = async (req, res) => {
  try {
    const stocks = await stockModel.find({});
    res.json({ success: true, data: stocks });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Unable to fetch the Stock" });
  }
};

//remove a stock item

const removeStock = async (req, res) => {
  try {
    const food = await stockModel.findById(req.body.id);
    fs.unlink(`uploads/${food.image}`, () => {});

    await stockModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Stock Item was deleted !" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Unable to delete the stock item" });
  }
};

export { addStock, listStock, removeStock };
