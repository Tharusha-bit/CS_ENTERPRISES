import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

//place order
const placeOrder = async (req, res) => {
  const frontend_url = "http://localhost:5173";

  try {
    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });

    await newOrder.save();
    await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

    res.json({ success: true, message: "Payment Successful !" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error !" });
  }
};

//user order for frontend

const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.body.userId });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error !" });
  }
};

//fetch the orders to the admin

const userOrdersAdmin = async (req, res) => {
  try {
    const response = await orderModel.find({});
    res.json({ success: true, message: "Fetched the orders", data: response });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Unable to fetch orders !" });
  }
};

const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });
    res.json({ success: true, message: "Status Updated !" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Failed to update the status" });
  }
};

export { placeOrder, userOrders, userOrdersAdmin, updateStatus };
