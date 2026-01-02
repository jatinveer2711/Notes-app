import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const secretKey = process.env.SECRET_KEY
export const verifyToken = async(req,res,next)=>{
    const authorization = req.headers.authorization
    if(!authorization || !authorization.startsWith("Bearer ")){
        return res.status(401).json({message:"access denied , unauthorized access"})
    }
    const token = authorization.split(" ")[1];
    try {
        const decoded = jwt.verify(token,secretKey);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(500).json({message:"invalid token"})
    }
}
