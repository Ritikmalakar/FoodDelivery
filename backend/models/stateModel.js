import mongoose from "mongoose";

const stateSchema=new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  email:{
    type:String,
    required:true,
    unique:true
  },
  password:{
    type:String,
    required:true
  },
  mobile:{
    type:String,
    required:true
  },
  role:{
    type:String,
    enum:["user","admin","delivery"],
    
    required:true
  },

},{timestamps:true})
const User=mongoose.model("User",stateSchema);
export default User;