import userModel from "../models/userModel.js"
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'




export const register = async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ message: 'email,password are required' });
  }

  const userExist = await userModel.findOne({ email });
  if (userExist) {
    return res.status(409).json({ message: "email already exist" });
  }

  const hashpass = await bcrypt.hash(password, 10);
  const newUser = await userModel.create({ email, password: hashpass });

  const token = jwt.sign({ userid: newUser._id, email }, process.env.JWT_SECRET);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    token,
    userid: newUser._id
  });
};



export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" })
  }

  const userExist = await userModel.findOne({ email});
  if (!userExist) {
    return res.status(404).json({ success: false, message: "user not found" })
  }

  const verifyed = await bcrypt.compare(password, userExist.password)
  if (!verifyed) {
    return res.status(401).json({ success: false, message: "password not match" }) 
  }

  const token = jwt.sign({ userid: userExist._id, email}, process.env.JWT_SECRET)
  res.status(200).json({ success: true, message: "logged in successfully", token, userid:userExist._id })
}

export const getUserById = async (req,res) =>{

  const {id} = req.params
  const user = await userModel.findById(id)
  if(!user){
    return res.json({message : " user not found"})

  }
  res.json({message : "userfound", user})
} 