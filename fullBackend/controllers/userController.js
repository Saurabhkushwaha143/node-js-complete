import User from "../models/userSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);

    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(401).json({
        error: "Already Signup"
      });
    }

    const user = await User.create({ username, email, password: hashPassword });
    res.status(201).json({ message: "Signup Successfully", user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        error: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
    );

    res.status(201).json({ message: "Login Successfully", token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};
