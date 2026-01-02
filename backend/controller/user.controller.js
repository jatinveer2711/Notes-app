import User from '../model/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';


dotenv.config();

const secretKey = process.env.SECRET_KEY

const generateToken = (id)=>{
    return jwt.sign({id},secretKey,{
        expiresIn:"7d"
    })
}
export const signup  = async(req,res)=>{
    try {
        const {firstName,lastName,email,password} = req.body ;
        const existingUser = await User.findOne({email});
        if(!email || !password){
            return res.status(400).json({message:"email and password are required"})
        }
        if(existingUser){
            return res.status(400).json({message:"user already exists"})
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassworrd = await bcrypt.hash(password,salt)
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password:hashedPassworrd
        });
        return res.status(201).json({message:"user created successfully"})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
};

export const login = async(req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({message:"user not found"})
        }
        const isMatched = await bcrypt.compare(password , user.password)
        if(!isMatched) return res.status(401).json({message:"user password is incorrect"})
        return res.status(200).json({message:"login succussfull" , token:generateToken(user._id),
    user:{_id:user._id,
        firstName:user.firstName,
        lastName:user.lastName,
        email:user.email,

    }})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
};

export const logout = async(req,res)=>{
    try {
        return res.status(200).json({message:"logout successful"})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}