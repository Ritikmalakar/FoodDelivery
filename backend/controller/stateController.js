
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'
import User from "../models/stateModel.js";
export async function register(req,res) {
  try{
const {...formData}=req.body;
if(!formData.email||!formData.name||!formData.password){
  return res.status(400).send({
    success:false,
    message:"all fields required"
  })
}  
const existUser=await User.findOne({email:formData.email});
if(existUser){
  return res.status(400).send({
    success:false,
    message:"user already exist"
  })
}
formData.password=await bcrypt.hash(formData.password,10);

const user=await User.create(formData);
 formData.password =
      undefined;
res.status(200).send({
  success:true,
  message:"registration successfully",
  user
})

  }catch(error){
    console.log(error);
    res.status(500).send({
      success:false,
      message:"error",
      error
    })
  }
  
}

export async function login(req,res){
  try{
const {email,password}=req.body;
if(!email||!password){
  return res.status(400).send({
    success:false,
    message:"all field required"
  })
}
const user=await User.findOne({email});
if(!user){
  return res.status(400).send({
    success:false,
    message:"user not found"
  })
}
const isMatch=await bcrypt.compare(password,user.password);
if(!isMatch){
  return res.status(400).send({
    success:false,
    message:"Invalid Credentials"
  })
}
const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"});
  user.password =
      undefined;

res.cookie("token",token,{
  maxAge:7*24*60*60*1000,
  httpOnly:true
})
res.status(200).send({
  success:true,
  message:"login success",
  user
})
  }catch(error){
    console.log(error);
    res.status(500).send({
      success:false,
      message:"error",
      error
    })
  }
}

export async function profile(req,res){
  res.status(200).send({
    success:true,
    message:"success"
  })
}