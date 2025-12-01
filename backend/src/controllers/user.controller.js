import userModel from "../models/user.model.js";
import { generateToken } from "../utils/generateToken.js";
import bcrypt from "bcrypt";

// controller for getting the current user
export const getCurrentUser = (req, res) => {
  // validating of user is present in the protect middleware
  if (!req.user) {
    return res.status(200).json({ user: null });
  }
  // givong response with the user present in the middlware
  return res.status(200).json({ user: req.user });
};

// controller for login user
export const loginUser = async (req, res) => {
  // getting email and password from the request body
  const email = req.body?.email.trim().toLowerCase();
  const password = req.body?.password.trim();

  // in case email or password is absent in the request body
  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "email and password both required" });
  }

  try {
    // finding the user in the database with the help of email
    const user = await userModel.findOne({ email });
    // validating if user isfound
    if (!user) {
      return res.status(404).json({ message: "Email not found!!" });
    }
    // validating the password
    const isMatched = await bcrypt.compare(password, user.password);
    //  in case password does not match
    if (!isMatched) {
      return res.status(401).json({ message: "Invalid password" });
    }
    // generating the token with the user id
    const token = generateToken(user._id);
    // setting the token in the cookie
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax", // conditional rendering for production and development
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000, // token expires in 7 days
    });
    
    res.status(200).json({
      _id: user._id,
      email: user.email,
    });
  } catch (error) {
    // in case the login fails
    return res
      .status(500)
      .json({ message: "Login failed!!", error: error.message });
  }
};

//  controller for registering a new user
// export const registerUser = async (req, res) => {
//   // extracting username,email and password from request body
//   const email = req.body.email?.trim().toLowerCase();
//   const password = req.body.password?.trim();

//   // validating if username,email or password is present in request body
//   if (!email || !password) {
//     return res.status(400).json({ message: "All fields are required." });
//   }
//   // regex for email eg aayush1006@gmail.com
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   // validating email with email regex
//   if (!emailRegex.test(email)) {
//     return res.status(400).json({
//       message: "Invalid email format",
//     });
//   }
//   //  regex for password eg.Aayush@123
//   const passwordRegex =
//     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
//   // validation of password with password regex
//   if (!passwordRegex.test(password)) {
//     return res.status(400).json({
//       message:
//         "Password must be at least 8 characters long and include an uppercase letter, a number, and a special character.",
//     });
//   }

//   try {
//     // checking if user already exists with the given email
//     const existing = await userModel.findOne({ email });
//     // in case the email already registered
//     if (existing) {
//       return res.status(400).json({ message: "User already exists" });
//     }
//     // hashing the password
//     const hashedPassword = await bcrypt.hash(password, 10);
//     // addingthe new user to the database
//     const newUser = await userModel.create({
//       email,
//       password: hashedPassword,
//     });
//     // creating a token with the user id
//     const token = generateToken(newUser._id);
//     // adding token to the cookie
//     res.cookie("token", token, {
//       httpOnly: true,
//       sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax", // checking if it is development or production
//       secure: process.env.NODE_ENV === "production",
//       maxAge: 7 * 24 * 60 * 60 * 1000, // token expires in 7 days
//     });
//     // sending the modified response
//     res.status(200).json({
//       _id: newUser._id,
//       email: newUser.email,
//       channel: newUser.channel,
//     });
//   } catch (error) {
//     // in case registration fails
//     res
//       .status(500)
//       .json({ message: "Registration failed!! ", error: error.message });
//   }
// };

export const registerUser = async (req, res) => {
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password?.trim();

  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid email format" });
  }

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      success: false,
      message:
        "Password must be at least 8 characters long and include an uppercase letter, a number, and a special character.",
    });
  }

  try {
    // ensure email not already taken
    const existing = await userModel.findOne({ email });
    if (existing) {
      return res
        .status(409)
        .json({ success: false, message: "Email already registered" });
    }

    // generate a base username from email local part
    const base =
      email
        .split("@")[0]
        .replace(/[^a-zA-Z0-9._-]/g, "")
        .toLowerCase() || "user";
    let username = base;
    let counter = 0;

    // loop until unique username found (stop after reasonable attempts)
    while (await userModel.findOne({ username })) {
      counter += 1;
      username = `${base}${counter}`;
      if (counter > 1000) {
        // safety fallback
        username = `${base}-${Date.now()}`;
        break;
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      email,
      username,
      password: hashedPassword,
    });

    const token = generateToken(newUser._id);

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // return consistent shaped response
    return res.status(201).json({
      success: true,
      data: {
        _id: newUser._id,
        email: newUser.email,
        username: newUser.username,
      },
    });
  } catch (error) {
    console.error("registerUser error:", error);

    // duplicate key error handler (safety)
    if (error.code === 11000) {
      const key = Object.keys(error.keyValue || {})[0] || "field";
      return res
        .status(409)
        .json({
          success: false,
          message: `${key} already exists`,
          keyValue: error.keyValue,
        });
    }

    return res
      .status(500)
      .json({
        success: false,
        message: "Registration failed",
        error: error.message,
      });
  }
};

// controller for logout of user
export const logoutUser = (req, res) => {
  // removing token from cookie
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
    secure: process.env.NODE_ENV === "production",
  });
  // giving a successful logout response
  return res.status(200).json({ message: "Logout successful" });
};
