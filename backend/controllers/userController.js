import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

//login user
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User does not exists !" });
    }
    const isMatched = await bcrypt.compare(password, user.password);

    if (!isMatched) {
      return res.json({ success: false, message: "Password is incorrect !" });
    }
    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: "Error !" });
  }
};

//create token

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

//regisgter user

const registerUser = async (req, res) => {
  const { name, phone, email, password } = req.body;
  try {
    //checking he user already exists
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User is already exists!" });
    }
    //validtaing email format and string password
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email !",
      });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a Strong password",
      });
    }

    if (phone.length <= 9) {
      return res.json({
        success: false,
        message: "Phone number should be more than 9 digits !",
      });
    }

    //hasing password

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name: name,
      email: email,
      password: hashedPassword,
    });

    const user = await newUser.save();
    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error !" });
  }
};

export { loginUser, registerUser };
