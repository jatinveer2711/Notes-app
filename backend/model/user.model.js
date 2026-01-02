import mongoose from "mongoose";
const userSChema = new mongoose.Schema({
    firstName:{
        type:String,
        require:[true,"please enter your name"]
    },
    lastName:{
        type:String,
        require:[true,"please enter your second name"]
    },
    email:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    },
},{timestamps:true})
const User = new mongoose.model("User",userSChema)
export default User