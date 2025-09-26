import jwt from "jsonwebtoken";
import dotenv from "dotenv";

const authMiddleware = async (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    dotenv.config();
    return res.json({ success: false, message: "Not a authorized user !" });
  }
  try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = token_decode.id;
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error!" });
  }
};

export default authMiddleware;
