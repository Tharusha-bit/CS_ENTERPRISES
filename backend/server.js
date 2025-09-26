import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import stockRouter from "./routes/stockRoute.js";
import userRouter from "./routes/userRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import dotenv from "dotenv";

const app = express();
const port = 4000;

dotenv.config();

//middlewares
app.use(express.json());
app.use(cors());
//database connection
await connectDB();

//api endpoints
app.use("/api/stock", stockRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/images", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("API IS WORKING !");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

//mongodb+srv://tharusha:tharusha@cluster0.w104b9z.mongodb.net/?
