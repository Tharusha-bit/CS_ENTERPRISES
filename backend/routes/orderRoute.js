import express from "express";
import {
  placeOrder,
  updateStatus,
  userOrders,
  userOrdersAdmin,
} from "../controllers/orderController.js";
import authMiddleware from "../middlewares/auth.js";

const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.post("/userorders", authMiddleware, userOrders);
orderRouter.get("/list", userOrdersAdmin);
orderRouter.post("/status", updateStatus);

export default orderRouter;
