import mongoose from "mongoose";

const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log("Database Connected !");
  });
  await mongoose.connect(
    "mongodb+srv://tharusha:tharusha@cluster0.w104b9z.mongodb.net/cs"
  );
};

export default connectDB;
