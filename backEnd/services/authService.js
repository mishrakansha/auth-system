import User from "../models/authModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// jwt token: json web token -> we will provide the password and email to the backend at it will provide us the token which we will use for the authentication each and every time so that we wee authicted with the same

// authentication  -> who you are you are
// authorization -> what u can access


// 123 -> dshfhskjdfhkhsdkhfh -> decryption not possible
// but in case of encryption we can decrypt the password
//123 -> sdfkjhhash 1skdjhfkh  789-> sdjkfhkjshash 1sdhfkhjh
// hash posioning attack -> salt

const generateToken = (id) => {
  return jwt.sign({id},process.env.JWT_SECRET, expiresIn: "7d")
}

export const registerUser = async({
  name, email, password
}) => {
  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new Error("User already exists");
  }

  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);
  const user = await User.create({
    name, email, password: hashPassword
  });
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
  }
}

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("User not present");
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid cred!!!");
  }

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
  }
}