import User from "../models/user.model";
import bcrypt from "bcryptjs";
import sendEmail from "../utils/sendEmail";

// Register user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name && !email && !password && !role) {
      return res.status(400).json({
        message: "Please provide name, email, password, role",
      });
    }

    // If user already exists
    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash the user password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create verification token
    const verificationToken = Math.floor(
      100000 + Math.random() * 900000,
    ).toString();

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      isApproved: role === "seller" ? false : true,
      verificationToken,
    });

    try {
      await sendEmail({
        email,
        subject: "Verify Your Email - Real Estate Platform",
        message: `<p>Your email verification code is: <strong>${verificationToken}</strong><p/><p>Please enter this code on the verification page to activate your account<p/>`,
      });
    } catch (emailError) {
      console.error("Failed to send verification email:", emailError);
    }

    res.status(201).json({
      message:
        "User registered. Please check your email for the verification code.",
      user: {
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email && !password) {
      return res.status(400).json({
        message: "Please provide email, password",
      });
    }

    // If user not already exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }
  } catch (error) {}
};
